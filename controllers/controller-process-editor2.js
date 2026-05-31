// ==========================================================================
// PROCESS EDITOR V2 (ANTV X6) CONTROLLER
// ==========================================================================

(function() {
  const laneHeight = 180;
  let surecEditorLanes = [];
  let surecEditorNodes = [];
  let surecEditorConnections = [];
  let surecEditorZoom = 1.0;
  let surecEditorSelectedId = null;
  let surecEditorEditingLaneId = null;
  let isAdjustingLanes = false; // flag to suppress events during bulk lane adjustment
  let surecEditorHistory = [];
  let surecEditorRedoHistory = [];
  let graph = null;
  let dnd = null;
  let pendingDeleteCellId = null;
  let manualRubberbandMoveHandler = null;
  let manualRubberbandUpHandler = null;
  const editorHistoryLimit = 20;

  // Global Loader helper functions utilizing the existing Supabase loader element
  function showGlobalLoader(title, subtitle = "Lütfen bekleyiniz...") {
    const loader = document.getElementById('supabase-saas-loader');
    if (loader) {
      const titleEl = loader.querySelector('.saas-loader-title');
      const subEl = loader.querySelector('.saas-loader-sub');
      if (titleEl) titleEl.textContent = title;
      if (subEl) subEl.textContent = subtitle;
      loader.style.display = 'flex';
      loader.style.opacity = '1';
    }
  }

  function hideGlobalLoader() {
    const loader = document.getElementById('supabase-saas-loader');
    if (loader) {
      loader.style.opacity = '0';
      setTimeout(() => {
        loader.style.display = 'none';
      }, 300);
    }
  }

  // Serializes the X6 SVG element and renders it on the html2canvas-generated canvas
  function drawSvgToCanvas(svgEl, canvas, width, height) {
    return new Promise((resolve, reject) => {
      try {
        if (!svgEl) {
          resolve(); // Resolve immediately if there is no SVG element
          return;
        }
        const serializer = new XMLSerializer();
        const clonedSvg = svgEl.cloneNode(true);
        
        clonedSvg.setAttribute('width', width);
        clonedSvg.setAttribute('height', height);
        clonedSvg.setAttribute('viewBox', `0 0 ${width} ${height}`);
        clonedSvg.style.width = width + 'px';
        clonedSvg.style.height = height + 'px';
        clonedSvg.style.position = 'static';
        clonedSvg.style.transform = 'none';

        let svgString = serializer.serializeToString(clonedSvg);
        
        if (!svgString.match(/^<svg[^>]+xmlns="http\:\/\/www\.w3\.org\/2000\/svg"/)) {
          svgString = svgString.replace(/^<svg/, '<svg xmlns="http://www.w3.org/2000/svg"');
        }

        const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
        const url = URL.createObjectURL(svgBlob);
        const img = new Image();
        
        img.onload = function() {
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width * 2, height * 2); // multiplied by 2 because scale is 2
          URL.revokeObjectURL(url);
          resolve();
        };
        
        img.onerror = function(err) {
          URL.revokeObjectURL(url);
          reject(err);
        };
        
        img.src = url;
      } catch (e) {
        reject(e);
      }
    });
  }

  // Color mappings for themes
  const colorThemes = {
    default: { fill: 'rgba(241, 245, 249, 0.95)', stroke: '#64748b', text: '#334155' },
    blue: { fill: 'rgba(219, 234, 254, 0.95)', stroke: '#2563eb', text: '#1e3a8a' },
    green: { fill: 'rgba(220, 252, 231, 0.95)', stroke: '#16a34a', text: '#14532d' },
    orange: { fill: 'rgba(255, 237, 213, 0.95)', stroke: '#ea580c', text: '#7c2d12' },
    red: { fill: 'rgba(254, 226, 226, 0.95)', stroke: '#dc2626', text: '#7f1d1d' },
    purple: { fill: 'rgba(243, 232, 255, 0.95)', stroke: '#9333ea', text: '#581c87' }
  };

  // Helper: Get hex configuration based on shape and custom color
  function getNodeAttrs(shapeType, colorTheme = 'default', label = '') {
    const theme = colorThemes[colorTheme] || colorThemes.default;
    
    // Default SVG attrs
    const baseAttrs = {
      body: {
        fill: theme.fill,
        stroke: theme.stroke,
        strokeWidth: 2,
        filter: 'drop-shadow(0px 2px 4px rgba(0,0,0,0.04))'
      },
      label: {
        text: label,
        fill: theme.text,
        fontSize: 12,
        fontWeight: '500',
        textWrap: {
          width: '90%',
          height: '90%',
          ellipsis: true,
          breakWord: true
        }
      }
    };

    if (shapeType === 'start') {
      baseAttrs.body.rx = 24;
      baseAttrs.body.ry = 24;
    } else if (shapeType === 'process') {
      baseAttrs.body.rx = 4;
      baseAttrs.body.ry = 4;
    } else if (shapeType === 'subprocess') {
      baseAttrs.body.rx = 4;
      baseAttrs.body.ry = 4;
    } else if (shapeType === 'decision') {
      // diamond polygon points mapping
      baseAttrs.body.points = '50,0 100,50 50,100 0,50';
      baseAttrs.label.textWrap.width = '70%';
      baseAttrs.label.textWrap.height = '70%';
    }

    return baseAttrs;
  }

  // Register Custom Shapes in X6
  function registerCustomShapes() {
    if (typeof window.X6 === 'undefined') return;

    // Subprocess shape (double outline border)
    if (!window.X6.Node.registry.exist('subprocess-shape')) {
      window.X6.Node.registry.register('subprocess-shape', {
        inherit: 'rect',
        markup: [
          { tagName: 'rect', selector: 'body' },
          { tagName: 'rect', selector: 'inner' },
          { tagName: 'text', selector: 'label' }
        ],
        attrs: {
          body: {
            fill: 'rgba(243, 232, 255, 0.95)',
            stroke: '#9333ea',
            strokeWidth: 1.5,
          },
          inner: {
            fill: 'none',
            stroke: '#9333ea',
            strokeWidth: 1.5,
            refX: 4,
            refY: 4,
            refWidth: -8,
            refHeight: -8
          },
          label: {
            fill: '#581c87',
            fontSize: 12,
            fontWeight: '500',
            textWrap: { width: '85%', height: '85%', ellipsis: true, breakWord: true }
          }
        }
      });
    }

    // Document shape (wavy bottom edge path)
    if (!window.X6.Node.registry.exist('document-shape')) {
      window.X6.Node.registry.register('document-shape', {
        inherit: 'path',
        markup: [
          { tagName: 'path', selector: 'body' },
          { tagName: 'text', selector: 'label' }
        ],
        attrs: {
          body: {
            d: 'M 0 0 L 140 0 L 140 50 Q 105 42 70 50 T 0 50 Z',
            fill: 'rgba(243, 232, 255, 0.95)',
            stroke: '#9333ea',
            strokeWidth: 2,
          },
          label: {
            fill: '#581c87',
            fontSize: 12,
            fontWeight: '500',
            textWrap: { width: '85%', height: '75%', ellipsis: true, breakWord: true },
            refY: 25,
            textAnchor: 'middle',
            textVerticalAnchor: 'middle'
          }
        }
      });
    }

    // Database / Data shape (cylinder cylinder path)
    if (!window.X6.Node.registry.exist('data-shape')) {
      window.X6.Node.registry.register('data-shape', {
        inherit: 'path',
        markup: [
          { tagName: 'path', selector: 'body' },
          { tagName: 'text', selector: 'label' }
        ],
        attrs: {
          body: {
            d: 'M 0 10 C 0 0, 140 0, 140 10 L 140 50 C 140 60, 0 60, 0 50 Z M 0 10 C 0 20, 140 20, 140 10',
            fill: 'rgba(6, 182, 212, 0.95)',
            stroke: '#06b6d4',
            strokeWidth: 2,
          },
          label: {
            fill: '#164e63',
            fontSize: 12,
            fontWeight: '500',
            textWrap: { width: '85%', height: '70%', ellipsis: true, breakWord: true },
            refY: 30,
            textAnchor: 'middle',
            textVerticalAnchor: 'middle'
          }
        }
      });
    }

    // Swimlane shape
    if (!window.X6.Node.registry.exist('swimlane-shape')) {
      window.X6.Node.registry.register('swimlane-shape', {
        inherit: 'rect',
        markup: [
          { tagName: 'rect', selector: 'body' },
          { tagName: 'rect', selector: 'header' },
          { tagName: 'text', selector: 'title' }
        ],
        attrs: {
          body: {
            refWidth: '100%',
            refHeight: '100%',
            fill: '#ffffff',
            stroke: 'rgba(148, 163, 184, 0.3)',
            strokeWidth: 2,
            strokeDasharray: '5,5'
          },
          header: {
            width: 50,
            refHeight: '100%',
            fill: '#3b82f6',
            stroke: 'none',
            strokeWidth: 0
          },
          title: {
            textAnchor: 'middle',
            textVerticalAnchor: 'middle',
            fontSize: 13,
            fontWeight: 'bold',
            fill: '#ffffff',
            refX: 25,
            refY: 0.5,
            transform: 'rotate(-90)'
          }
        }
      });
    }
  }

  // Get ports definition for 4 sides snapping
  function getPortsConfig() {
    return {
      groups: {
        top: { position: 'top', attrs: { circle: { r: 4.5, magnet: true, stroke: '#64748b', strokeWidth: 1.5, fill: '#fff', style: { cursor: 'crosshair' } } } },
        bottom: { position: 'bottom', attrs: { circle: { r: 4.5, magnet: true, stroke: '#64748b', strokeWidth: 1.5, fill: '#fff', style: { cursor: 'crosshair' } } } },
        left: { position: 'left', attrs: { circle: { r: 4.5, magnet: true, stroke: '#64748b', strokeWidth: 1.5, fill: '#fff', style: { cursor: 'crosshair' } } } },
        right: { position: 'right', attrs: { circle: { r: 4.5, magnet: true, stroke: '#64748b', strokeWidth: 1.5, fill: '#fff', style: { cursor: 'crosshair' } } } },
      },
      items: [
        { group: 'top', id: 'top' },
        { group: 'bottom', id: 'bottom' },
        { group: 'left', id: 'left' },
        { group: 'right', id: 'right' }
      ]
    };
  }

  // Initialize view and load graph
  function initSurecEditoru2() {
    if (typeof window.X6 === 'undefined') {
      showToast("AntV X6 kütüphanesi yüklenemedi!", "error");
      return;
    }

    registerCustomShapes();

    // 1. Reset state
    surecEditorSelectedId = null;
    surecEditorEditingLaneId = null;
    hidePropertiesPanel();

    const data = getData();
    const activeWorkflowId = window.activeWorkflowId;
    let flowchart = null;

    if (activeWorkflowId && data.surecIsAkislari) {
      const activeWorkflow = data.surecIsAkislari.find(a => a.id === activeWorkflowId);
      if (activeWorkflow) {
        if (activeWorkflow.flowchart) {
          flowchart = activeWorkflow.flowchart;
        } else {
          // Initialize a brand new empty flowchart for workflow-specific diagrams
          flowchart = {
            version: 'v2_perfect',
            lanes: [
              { id: "lane-1", title: "Süreç Sahibi", color: "blue", order: 0, height: 180 },
              { id: "lane-2", title: "Süreç Ekibi", color: "green", order: 1, height: 180 },
              { id: "lane-3", title: "İlgili Birimler", color: "orange", order: 2, height: 180 },
              { id: "lane-4", title: "Yönetim", color: "purple", order: 3, height: 180 }
            ],
            nodes: [],
            connections: []
          };
          const idx = data.surecIsAkislari.findIndex(a => a.id === activeWorkflowId);
          if (idx !== -1) {
            data.surecIsAkislari[idx].flowchart = flowchart;
            if (typeof saveData === 'function') saveData(data);
          }
        }
      }
    }

    if (!flowchart || !flowchart.nodes) {
      flowchart = data.surecEditorFlowchart || {};
    }
    
    // Forced Migration/Reset Helper to guarantee bug-free, perfect coordinates and structure
    if (!flowchart.version || flowchart.version !== 'v2_perfect') {
      flowchart = {
        version: 'v2_perfect',
        lanes: [
          { id: "lane-1", title: "Süreç Sahibi", color: "blue", order: 0, height: 180 },
          { id: "lane-2", title: "Süreç Ekibi", color: "green", order: 1, height: 180 },
          { id: "lane-3", title: "İlgili Birimler", color: "orange", order: 2, height: 180 },
          { id: "lane-4", title: "Yönetim", color: "purple", order: 3, height: 180 }
        ],
        nodes: [
          { id: "node-1", type: "start", label: "Kapsam Belirleme ve Planlama", code: "BAŞLA", laneId: "lane-1", x: 80, y: 60, responsible: "Yönetici" },
          { id: "node-2", type: "process", label: "Risk Değerlendirmesi", code: "S-1", laneId: "lane-2", x: 260, y: 240, responsible: "Denetçi" },
          { id: "node-3", type: "process", label: "Kontrollerin Belirlenmesi", code: "S-2", laneId: "lane-2", x: 480, y: 240, responsible: "Denetçi" },
          { id: "node-4", type: "process", label: "Uygulama Planı Oluşturma", code: "S-3", laneId: "lane-2", x: 700, y: 240, responsible: "Denetçi" },
          { id: "node-5", type: "process", label: "Kontrollerin Uygulanması", code: "S-4", laneId: "lane-3", x: 700, y: 420, responsible: "İlgili Departmanlar" },
          { id: "node-6", type: "process", label: "İzleme ve Ölçüm", code: "S-5", laneId: "lane-3", x: 920, y: 420, responsible: "Kalite" },
          { id: "node-7", type: "decision", label: "Değerlendirme Sonucu Uygun mu?", code: "K-1", laneId: "lane-3", x: 1140, y: 400, responsible: "Kalite" },
          { id: "node-8", type: "process", label: "Performans Değerlendirme ve Raporlama", code: "S-6", laneId: "lane-2", x: 1140, y: 240, responsible: "Denetçi" },
          { id: "node-9", type: "subprocess", label: "Yönetimin Gözden Geçirmesi", code: "AS-1", laneId: "lane-4", x: 1360, y: 600, responsible: "Yönetici" },
          { id: "node-10", type: "start", label: "Bitiş", code: "BİTİR", laneId: "lane-1", x: 1480, y: 60, responsible: "Yönetici" }
        ],
        connections: [
          { sourceId: "node-1", targetId: "node-2", sourceAnchor: "Right", targetAnchor: "Left" },
          { sourceId: "node-2", targetId: "node-3", sourceAnchor: "Right", targetAnchor: "Left" },
          { sourceId: "node-3", targetId: "node-4", sourceAnchor: "Right", targetAnchor: "Left" },
          { sourceId: "node-4", targetId: "node-5", sourceAnchor: "Bottom", targetAnchor: "Top" },
          { sourceId: "node-5", targetId: "node-6", sourceAnchor: "Right", targetAnchor: "Left" },
          { sourceId: "node-6", targetId: "node-7", sourceAnchor: "Right", targetAnchor: "Left" },
          { sourceId: "node-7", targetId: "node-8", sourceAnchor: "Top", targetAnchor: "Bottom", label: "Evet" },
          { sourceId: "node-7", targetId: "node-5", sourceAnchor: "Left", targetAnchor: "Bottom", label: "Hayır" },
          { sourceId: "node-8", targetId: "node-9", sourceAnchor: "Right", targetAnchor: "Top" },
          { sourceId: "node-9", targetId: "node-10", sourceAnchor: "Top", targetAnchor: "Bottom" }
        ]
      };
      
      if (activeWorkflowId && data.surecIsAkislari) {
        const idx = data.surecIsAkislari.findIndex(a => a.id === activeWorkflowId);
        if (idx !== -1) {
          data.surecIsAkislari[idx].flowchart = flowchart;
          if (typeof saveData === 'function') saveData(data);
        }
      } else {
        data.surecEditorFlowchart = flowchart;
        if (typeof saveData === 'function') saveData(data);
      }
    }

    surecEditorLanes = flowchart.lanes || [
      { id: "lane-1", title: "Süreç Sahibi", color: "blue", order: 0, height: 180 },
      { id: "lane-2", title: "Süreç Ekibi", color: "green", order: 1, height: 180 },
      { id: "lane-3", title: "İlgili Birimler", color: "orange", order: 2, height: 180 },
      { id: "lane-4", title: "Yönetim", color: "purple", order: 3, height: 180 }
    ];

    surecEditorNodes = flowchart.nodes || [];
    surecEditorConnections = flowchart.connections || [];

    // Sort lanes by order
    surecEditorLanes.sort((a, b) => a.order - b.order);

    // Dom Elements
    const container = document.getElementById('x6-graph-container');
    const canvasEl = document.getElementById('editor-canvas2');
    const canvasWrapper = document.getElementById('editor-canvas-wrapper2');

    if (!container) return;
    container.innerHTML = '<div class="editor-drop-zone-indicator" id="editor-drop-zone2">Öğeyi buraya sürükleyin</div>';

    // Set canvas dimensions
    const totalHeight = surecEditorLanes.reduce((sum, l) => sum + (l.height || laneHeight), 0);
    if (canvasEl) {
      canvasEl.style.width = "4000px";
      canvasEl.style.height = totalHeight + "px";
    }

    // 2. Initialize X6 Graph (safely dispose of any active prior instance to release resources and event listeners)
    if (graph) {
      try {
        graph.dispose();
      } catch (e) {
        console.warn("Previous graph dispose failed:", e);
      }
    }
    graph = new window.X6.Graph({
      container: container,
      width: 4000,
      height: totalHeight,
      background: { color: '#ffffff' },
      grid: {
        size: 10,
        visible: true,
        type: 'doubleMesh',
        args: [
          { color: '#f1f5f9', thickness: 1 },
          { color: '#e2e8f0', thickness: 1, factor: 4 }
        ]
      },
      panning: false,
      mousewheel: false,
      embedding: {
        enabled: true,
        findParent({ node }) {
          if (node.shape === 'swimlane-shape') return [];
          const bbox = node.getBBox();
          return this.getNodes().filter((target) => {
            if (target.shape === 'swimlane-shape') {
              const targetBBox = target.getBBox();
              return targetBBox.intersectsWithRect(bbox);
            }
            return false;
          });
        },
        validate({ node, parent }) {
          return parent && parent.shape === 'swimlane-shape';
        }
      },
      interacting: {
        nodeMovable(view) {
          return view.cell.shape !== 'swimlane-shape';
        },
        edgeMovable: true,
        edgeLabelMovable: true,
      },
      connecting: {
        router: {
          name: 'manhattan',
          args: { padding: 20 },
        },
        connector: {
          name: 'rounded',
          args: { radius: 8 },
        },
        anchor: 'center',
        connectionPoint: 'anchor',
        allowBlank: false,
        allowLoop: false,
        snap: { radius: 25 },
        createEdge() {
          return new window.X6.Shape.Edge({
            attrs: {
              line: {
                stroke: '#64748b',
                strokeWidth: 2,
                targetMarker: {
                  name: 'block',
                  width: 8,
                  height: 8,
                },
              },
            },
            zIndex: 10
          });
        },
        validateConnection({ sourceCell, targetCell, targetMagnet }) {
          // Prevent self-loop connection (connecting a node to itself)
          if (sourceCell && targetCell && sourceCell.id === targetCell.id) {
            return false;
          }
          // Connections to other nodes must end at a valid port magnet
          return !!targetMagnet;
        }
      }
    });

    // 3. Register Plugins (X6 v3 exports plugins directly under window.X6)
    const SelectionPlugin = window.X6.Selection;
    const ExportPlugin = window.X6.Export;
    const DndPlugin = window.X6.Dnd;
    const TransformPlugin = window.X6.Transform;

    if (SelectionPlugin) {
      graph.use(new SelectionPlugin({
        enabled: true,
        multiple: true,
        rubberband: true,
        movable: true,
        showNodeSelectionBox: true,
        showEdgeSelectionBox: true,
        strict: false,
        modifiers: null,
        multipleSelectionModifiers: ['ctrl', 'meta', 'shift'],
        filter(cell) {
          return cell.shape !== 'swimlane-shape';
        }
      }));
    }

    if (TransformPlugin) {
      graph.use(new TransformPlugin({
        resizing: {
          enabled: (node) => node.shape !== 'swimlane-shape',
          orthogonal: false,
          minWidth: 60,
          minHeight: 30,
          maxWidth: 600,
          maxHeight: 400
        }
      }));
    }

    if (ExportPlugin) {
      graph.use(new ExportPlugin());
    }

    if (DndPlugin) {
      dnd = new DndPlugin({
        target: graph,
        scaled: false,
        animation: true,
        validateNode() { return true; }
      });
    }

    // 4. Populate responsible select
    const roles = data.roles || [];
    const respSelect = document.getElementById('prop-node-responsible2');
    if (respSelect) {
      respSelect.innerHTML = '<option value="">Seçiniz...</option>' + 
        roles.map(r => `<option value="${r.name}">${r.name}</option>`).join('');
    }

    // 5. Draw existing nodes and lanes, immediately establishing parent-child relationships on boot!
    loadStateDirectly({
      lanes: surecEditorLanes,
      nodes: surecEditorNodes,
      connections: surecEditorConnections
    });

    // 6. Bind Graph Events
    bindGraphEvents();

    // 7. Bind UI Control Events
    bindUIEvents();
    bindManualRubberbandSelection();

    // 10. Load History & Save Initial State
    surecEditorHistory = [JSON.stringify(getSerializedState())];
    surecEditorRedoHistory = [];
    updateUndoRedoButtons();
    updateMinimap();
  }

  function resizeCanvasToLaneHeight(lanes = surecEditorLanes) {
    const totalHeight = lanes.reduce((sum, l) => sum + (l.height || laneHeight), 0);
    const canvasEl = document.getElementById('editor-canvas2');
    if (canvasEl) {
      canvasEl.style.width = "4000px";
      canvasEl.style.height = totalHeight + "px";
    }
    if (graph) {
      graph.resize(4000, totalHeight);
    }
    return totalHeight;
  }

  function getShapeConfigForNodeType(type) {
    let shapeName = 'rect';
    let width = 140;
    let height = 60;

    if (type === 'subprocess') {
      shapeName = 'subprocess-shape';
    } else if (type === 'decision') {
      shapeName = 'polygon';
      width = 100;
      height = 100;
    } else if (type === 'document') {
      shapeName = 'document-shape';
    } else if (type === 'data') {
      shapeName = 'data-shape';
    }

    return { shapeName, width, height };
  }

  function createOrUpdateNodeFromState(node) {
    if (!graph || !node || !node.id) return;

    const defaultConfig = getShapeConfigForNodeType(node.type);
    const shapeName = defaultConfig.shapeName;
    const width = node.width || defaultConfig.width;
    const height = node.height || defaultConfig.height;
    const theme = node.color || 'default';
    const attrs = getNodeAttrs(node.type, theme, node.label || '');
    const assignedLaneId = node.laneId || calculateLaneIdByY(node.y);
    const parentNode = graph.getCellById(`swimlane-${assignedLaneId}`);
    let cell = graph.getCellById(node.id);

    if (cell && cell.shape !== shapeName) {
      graph.removeCell(cell);
      cell = null;
    }

    if (!cell) {
      cell = graph.addNode({
        id: node.id,
        shape: shapeName,
        x: node.x,
        y: node.y,
        width,
        height,
        attrs,
        ports: getPortsConfig(),
        data: {
          code: node.code || '',
          desc: node.desc || '',
          responsible: node.responsible || '',
          type: node.type,
          color: theme,
          laneId: assignedLaneId
        },
        zIndex: 5
      });
    } else {
      cell.position(node.x, node.y);
      if (typeof cell.resize === 'function') {
        cell.resize(width, height);
      } else {
        cell.size(width, height);
      }
      cell.setAttrs(attrs);
      cell.setData({
        code: node.code || '',
        desc: node.desc || '',
        responsible: node.responsible || '',
        type: node.type,
        color: theme,
        laneId: assignedLaneId
      });
    }

    if (parentNode && getCellIdSafely(cell.getParent()) !== parentNode.id) {
      const oldParent = cell.getParent();
      if (oldParent && typeof oldParent.removeChild === 'function') {
        oldParent.removeChild(cell);
      }
      parentNode.addChild(cell);
      cell.position(node.x, node.y);
    }
  }

  function createOrUpdateEdgeFromState(conn) {
    if (!graph || !conn) return;

    const id = conn.id || `${conn.sourceId}-${conn.targetId}-${conn.sourceAnchor || 'Right'}-${conn.targetAnchor || 'Left'}-${conn.label || ''}`;
    const edgeConfig = {
      id,
      source: { cell: conn.sourceId, port: conn.sourceAnchor ? conn.sourceAnchor.toLowerCase() : 'right' },
      target: { cell: conn.targetId, port: conn.targetAnchor ? conn.targetAnchor.toLowerCase() : 'left' },
      labels: conn.label ? [{ attrs: { text: { text: conn.label } } }] : [],
      attrs: {
        line: {
          stroke: '#64748b',
          strokeWidth: 2,
          targetMarker: {
            name: 'block',
            width: 8,
            height: 8,
          },
        },
      },
      zIndex: 10
    };

    const existing = graph.getCellById(id);
    if (existing && existing.isEdge && existing.isEdge()) {
      existing.setSource(edgeConfig.source);
      existing.setTarget(edgeConfig.target);
      existing.setLabels(edgeConfig.labels);
      existing.setAttrs(edgeConfig.attrs);
      existing.setZIndex(10);
    } else {
      graph.addEdge(edgeConfig);
    }
  }

  function getBestPortsBetweenNodes(sourceNode, targetNode) {
    if (!sourceNode || !targetNode) {
      return { sourcePort: 'right', targetPort: 'left' };
    }

    const sourceBox = sourceNode.getBBox();
    const targetBox = targetNode.getBBox();
    const sourceCenter = {
      x: sourceBox.x + sourceBox.width / 2,
      y: sourceBox.y + sourceBox.height / 2
    };
    const targetCenter = {
      x: targetBox.x + targetBox.width / 2,
      y: targetBox.y + targetBox.height / 2
    };
    const dx = targetCenter.x - sourceCenter.x;
    const dy = targetCenter.y - sourceCenter.y;

    if (Math.abs(dx) >= Math.abs(dy)) {
      return dx >= 0
        ? { sourcePort: 'right', targetPort: 'left' }
        : { sourcePort: 'left', targetPort: 'right' };
    }

    return dy >= 0
      ? { sourcePort: 'bottom', targetPort: 'top' }
      : { sourcePort: 'top', targetPort: 'bottom' };
  }

  function rerouteEdgesForNode(node) {
    if (!graph || !node || node.shape === 'swimlane-shape') return;

    const connectedEdges = typeof graph.getConnectedEdges === 'function' ? graph.getConnectedEdges(node) : [];
    connectedEdges.forEach(edge => {
      const source = edge.getSource();
      const target = edge.getTarget();
      if (!source.cell || !target.cell) return;

      const sourceNode = graph.getCellById(source.cell);
      const targetNode = graph.getCellById(target.cell);
      if (!sourceNode || !targetNode || sourceNode.shape === 'swimlane-shape' || targetNode.shape === 'swimlane-shape') return;

      const ports = getBestPortsBetweenNodes(sourceNode, targetNode);
      edge.setSource({ cell: source.cell, port: ports.sourcePort });
      edge.setTarget({ cell: target.cell, port: ports.targetPort });
    });
  }

  function getDefaultEditorTemplate() {
    return {
      lanes: [
        { id: "lane-1", title: "Süreç Sahibi", color: "blue", order: 0, height: 180 },
        { id: "lane-2", title: "Süreç Ekibi", color: "green", order: 1, height: 180 },
        { id: "lane-3", title: "İlgili Birimler", color: "orange", order: 2, height: 180 },
        { id: "lane-4", title: "Yönetim", color: "purple", order: 3, height: 180 }
      ],
      nodes: [
        { id: "node-1", type: "start", label: "Kapsam Belirleme ve Planlama", code: "BAŞLA", laneId: "lane-1", x: 80, y: 60, responsible: "Yönetici" },
        { id: "node-2", type: "process", label: "Risk Değerlendirmesi", code: "S-1", laneId: "lane-2", x: 260, y: 240, responsible: "Denetçi" },
        { id: "node-3", type: "process", label: "Kontrollerin Belirlenmesi", code: "S-2", laneId: "lane-2", x: 480, y: 240, responsible: "Denetçi" },
        { id: "node-4", type: "process", label: "Uygulama Planı Oluşturma", code: "S-3", laneId: "lane-2", x: 700, y: 240, responsible: "Denetçi" },
        { id: "node-5", type: "process", label: "Kontrollerin Uygulanması", code: "S-4", laneId: "lane-3", x: 700, y: 420, responsible: "İlgili Departmanlar" },
        { id: "node-6", type: "process", label: "İzleme ve Ölçüm", code: "S-5", laneId: "lane-3", x: 920, y: 420, responsible: "Kalite" },
        { id: "node-7", type: "decision", label: "Değerlendirme Sonucu Uygun mu?", code: "K-1", laneId: "lane-3", x: 1140, y: 400, responsible: "Kalite" },
        { id: "node-8", type: "process", label: "Performans Değerlendirme ve Raporlama", code: "S-6", laneId: "lane-2", x: 1140, y: 240, responsible: "Denetçi" },
        { id: "node-9", type: "subprocess", label: "Yönetimin Gözden Geçirmesi", code: "AS-1", laneId: "lane-4", x: 1360, y: 600, responsible: "Yönetici" },
        { id: "node-10", type: "start", label: "Bitiş", code: "BİTİR", laneId: "lane-1", x: 1480, y: 60, responsible: "Yönetici" }
      ],
      connections: [
        { sourceId: "node-1", targetId: "node-2", sourceAnchor: "Right", targetAnchor: "Left" },
        { sourceId: "node-2", targetId: "node-3", sourceAnchor: "Right", targetAnchor: "Left" },
        { sourceId: "node-3", targetId: "node-4", sourceAnchor: "Right", targetAnchor: "Left" },
        { sourceId: "node-4", targetId: "node-5", sourceAnchor: "Bottom", targetAnchor: "Top" },
        { sourceId: "node-5", targetId: "node-6", sourceAnchor: "Right", targetAnchor: "Left" },
        { sourceId: "node-6", targetId: "node-7", sourceAnchor: "Right", targetAnchor: "Left" },
        { sourceId: "node-7", targetId: "node-8", sourceAnchor: "Top", targetAnchor: "Bottom", label: "Evet" },
        { sourceId: "node-7", targetId: "node-5", sourceAnchor: "Left", targetAnchor: "Bottom", label: "Hayır" },
        { sourceId: "node-8", targetId: "node-9", sourceAnchor: "Right", targetAnchor: "Top" },
        { sourceId: "node-9", targetId: "node-10", sourceAnchor: "Top", targetAnchor: "Bottom" }
      ]
    };
  }

  function resetEditorToDefaultTemplate() {
    const emptyTemplate = {
      lanes: JSON.parse(JSON.stringify(surecEditorLanes)),
      nodes: [],
      connections: []
    };
    loadStateDirectly(emptyTemplate);
    saveEditorState(true);
    showToast("Editör temizlendi.", "success");
  }

  // Get clean serializable JSON state
  function getSerializedState() {
    const nodes = [];
    const connections = [];

    // Extract nodes (excluding background swimlane nodes)
    const x6Nodes = graph.getNodes().filter(n => n.shape !== 'swimlane-shape');
    x6Nodes.forEach(x6n => {
      const data = x6n.getData() || {};
      const pos = x6n.position();
      const size = x6n.size();

      nodes.push({
        id: x6n.id,
        type: data.type || 'process',
        label: x6n.attr('label/text') || '',
        x: pos.x,
        y: pos.y, // X6 position() returns canvas-absolute coordinates by default
        width: size.width,
        height: size.height,
        code: data.code || '',
        desc: data.desc || '',
        laneId: data.laneId || calculateLaneIdByY(pos.y),
        responsible: data.responsible || '',
        color: data.color || 'default'
      });
    });

    // Extract edges
    const x6Edges = graph.getEdges();
    x6Edges.forEach(x6e => {
      const source = x6e.getSource();
      const target = x6e.getTarget();
      const labels = x6e.getLabels();
      const labelText = labels.length > 0 ? labels[0].attrs?.text?.text || '' : '';

      if (source.cell && target.cell) {
        // Map X6 port back to capitalize anchor names expected by database/renderer
        const sourceAnchor = source.port ? source.port.charAt(0).toUpperCase() + source.port.slice(1) : 'Right';
        const targetAnchor = target.port ? target.port.charAt(0).toUpperCase() + target.port.slice(1) : 'Left';
        const edgeId = x6e.id || `${source.cell}-${target.cell}-${sourceAnchor}-${targetAnchor}-${labelText}`;

        connections.push({
          id: edgeId,
          sourceId: source.cell,
          targetId: target.cell,
          sourceAnchor: sourceAnchor,
          targetAnchor: targetAnchor,
          label: labelText
        });
      }
    });

    return {
      lanes: surecEditorLanes,
      nodes: nodes,
      connections: connections
    };
  }

  // Save current graph state to Supabase / Local database
  function saveEditorState(pushToHistory = true) {
    const data = getData();
    const editorState = getSerializedState();
    editorState.version = 'v2_perfect'; // Maintain version integrity
    
    // Sync local script variables
    surecEditorNodes = editorState.nodes;
    surecEditorConnections = editorState.connections;

    const activeWorkflowId = window.activeWorkflowId;
    if (activeWorkflowId && data.surecIsAkislari) {
      const idx = data.surecIsAkislari.findIndex(a => a.id === activeWorkflowId);
      if (idx !== -1) {
        data.surecIsAkislari[idx].flowchart = editorState;
      }
    } else {
      data.surecEditorFlowchart = editorState;
    }
    saveData(data);

    if (pushToHistory) {
      const serialized = JSON.stringify(editorState);
      if (surecEditorHistory.length === 0 || surecEditorHistory[surecEditorHistory.length - 1] !== serialized) {
        surecEditorHistory.push(serialized);
        if (surecEditorHistory.length > editorHistoryLimit) {
          surecEditorHistory.shift();
        }
        surecEditorRedoHistory = []; // clear redo stack on new action
      }
    }
    updateUndoRedoButtons();
    updateMinimap();
  }

  function restoreEditorStateFromHistory(serializedState) {
    const state = JSON.parse(serializedState);
    clearGraphSelection();
    surecEditorSelectedId = null;
    hidePropertiesPanel();

    isAdjustingLanes = true;
    try {
      surecEditorLanes = state.lanes || [];
      surecEditorLanes.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
      resizeCanvasToLaneHeight(surecEditorLanes);
      renderLanes();

      const targetNodeIds = new Set((state.nodes || []).map(node => node.id));
      const targetEdgeIds = new Set((state.connections || []).map(conn => conn.id || `${conn.sourceId}-${conn.targetId}-${conn.sourceAnchor || 'Right'}-${conn.targetAnchor || 'Left'}-${conn.label || ''}`));

      graph.getEdges().forEach(edge => {
        if (!targetEdgeIds.has(edge.id)) {
          graph.removeCell(edge);
        }
      });

      graph.getNodes()
        .filter(node => node.shape !== 'swimlane-shape')
        .forEach(node => {
          if (!targetNodeIds.has(node.id)) {
            graph.removeCell(node);
          }
        });

      (state.nodes || []).forEach(createOrUpdateNodeFromState);
      (state.connections || []).forEach(createOrUpdateEdgeFromState);
    } finally {
      isAdjustingLanes = false;
    }

    const data = getData();
    const activeWorkflowId = window.activeWorkflowId;
    const restoredFlowchart = {
      ...state,
      version: 'v2_perfect'
    };

    if (activeWorkflowId && data.surecIsAkislari) {
      const idx = data.surecIsAkislari.findIndex(a => a.id === activeWorkflowId);
      if (idx !== -1) {
        data.surecIsAkislari[idx].flowchart = restoredFlowchart;
      }
    } else {
      data.surecEditorFlowchart = restoredFlowchart;
    }
    saveData(data);

    surecEditorNodes = state.nodes || [];
    surecEditorConnections = state.connections || [];
    updateUndoRedoButtons();
    updateMinimap();
  }

  // Calculate Lane ID by absolute Y position
  function calculateLaneIdByY(y) {
    const sorted = [...surecEditorLanes].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    let cumulativeTop = 0;
    let laneId = sorted.length > 0 ? sorted[0].id : "lane-1";
    
    for (let i = 0; i < sorted.length; i++) {
      const lane = sorted[i];
      const h = lane.height || laneHeight;
      if (y >= cumulativeTop && y < cumulativeTop + h) {
        laneId = lane.id;
        break;
      }
      cumulativeTop += h;
    }
    if (y >= cumulativeTop && sorted.length > 0) {
      laneId = sorted[sorted.length - 1].id;
    }
    return laneId;
  }

  // Calculate mid-Y position of a specific lane
  function calculateLaneMidY(laneId) {
    const sorted = [...surecEditorLanes].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    let cumulativeTop = 0;
    for (let i = 0; i < sorted.length; i++) {
      const lane = sorted[i];
      const h = lane.height || laneHeight;
      if (lane.id === laneId) {
        return cumulativeTop + (h / 2);
      }
      cumulativeTop += h;
    }
    return 90; // default midpoint
  }

  // Clear all selections safely across X6 versions/configurations
  function clearGraphSelection() {
    if (!graph) return;
    try {
      if (typeof graph.cleanSelection === 'function') {
        graph.cleanSelection();
      } else if (typeof graph.resetSelection === 'function') {
        graph.resetSelection();
      } else {
        const selectionPlugin = graph.getPlugin ? graph.getPlugin('selection') : null;
        if (selectionPlugin && typeof selectionPlugin.cleanSelection === 'function') {
          selectionPlugin.cleanSelection();
        } else if (selectionPlugin && typeof selectionPlugin.getSelectedCells === 'function') {
          const selected = selectionPlugin.getSelectedCells();
          if (selected && selected.length > 0) {
            unselectCells(selected);
          }
        } else if (typeof graph.getSelectedCells === 'function') {
          const selected = graph.getSelectedCells();
          if (selected && selected.length > 0) {
            unselectCells(selected);
          }
        }
      }
    } catch (e) {
      console.warn("Could not clear selection:", e);
    }
  }

  function selectCells(cells) {
    if (!graph || !cells) return;
    const cellArray = Array.isArray(cells) ? cells : [cells];
    if (cellArray.length === 0) return;
    try {
      if (typeof graph.select === 'function') {
        graph.select(cellArray);
      } else {
        const selectionPlugin = graph.getPlugin ? graph.getPlugin('selection') : null;
        if (selectionPlugin && typeof selectionPlugin.select === 'function') {
          selectionPlugin.select(cellArray);
        }
      }
    } catch (e) {
      console.warn("Could not select cells:", e);
    }
  }

  function unselectCells(cells) {
    if (!graph || !cells) return;
    const cellArray = Array.isArray(cells) ? cells : [cells];
    if (cellArray.length === 0) return;
    try {
      if (typeof graph.unselect === 'function') {
        graph.unselect(cellArray);
      } else {
        const selectionPlugin = graph.getPlugin ? graph.getPlugin('selection') : null;
        if (selectionPlugin && typeof selectionPlugin.unselect === 'function') {
          selectionPlugin.unselect(cellArray);
        }
      }
    } catch (e) {
      console.warn("Could not unselect cells:", e);
    }
  }

  function autoFitNodeSize(node, text) {
    if (!node || node.shape === 'swimlane-shape' || !text) return;
    
    // Standard starting size config
    let baseWidth = 140;
    let baseHeight = 60;
    
    if (node.shape === 'subprocess-shape') {
      baseWidth = 140;
      baseHeight = 60;
    } else if (node.shape === 'polygon') { // Decision diamond
      baseWidth = 100;
      baseHeight = 100;
    } else if (node.shape === 'document-shape') {
      baseWidth = 140;
      baseHeight = 60;
    } else if (node.shape === 'data-shape') {
      baseWidth = 140;
      baseHeight = 60;
    }
    
    // Keep current width if already set or use baseWidth
    const currentSize = node.size();
    const currentWidth = currentSize.width || baseWidth;
    
    // Calculate how many characters fit in one line based on currentWidth
    // e.g. 1 character is ~7px wide. We use 85% of node width for text wrapping.
    const usableWidth = currentWidth * 0.85;
    const charsPerLine = Math.max(10, Math.floor(usableWidth / 7));
    
    // Split by manual newlines first, then wrap each segment
    const lines = text.split('\n');
    let totalLinesCount = 0;
    
    lines.forEach(l => {
      if (l.length === 0) {
        totalLinesCount += 1;
      } else {
        totalLinesCount += Math.max(1, Math.ceil(l.length / charsPerLine));
      }
    });
    
    // Calculate estimated height (1 line is ~18px, add padding)
    const estHeight = Math.max(baseHeight, (totalLinesCount * 18) + 24);
    
    if (node.shape === 'polygon') {
      const size = Math.max(currentWidth, estHeight);
      node.resize(size, size);
    } else {
      node.resize(currentWidth, estHeight);
    }
  }

  function getSelectedCell() {
    if (!graph) return null;
    if (surecEditorSelectedId) {
      const selected = graph.getCellById(surecEditorSelectedId);
      if (selected && selected.shape !== 'swimlane-shape') return selected;
    }

    try {
      const selectedCells = typeof graph.getSelectedCells === 'function' ? graph.getSelectedCells() : [];
      const selected = (selectedCells || []).find(cell => cell.shape !== 'swimlane-shape');
      return selected || null;
    } catch (e) {
      return null;
    }
  }

  function openDeleteConfirm(cell) {
    if (!cell || cell.shape === 'swimlane-shape') return;

    pendingDeleteCellId = cell.id;
    const modal = document.getElementById('editor-delete-confirm-modal2');
    const title = document.getElementById('editor-delete-confirm-title2');
    const desc = document.getElementById('editor-delete-confirm-desc2');
    const isNode = cell.isNode && cell.isNode();

    if (title) title.textContent = isNode ? "Şekli sil?" : "Bağlantıyı sil?";
    if (desc) {
      desc.textContent = isNode
        ? "Seçili şekil ve ona bağlı bağlantılar çizimden kaldırılacak."
        : "Seçili bağlantı çizimden kaldırılacak.";
    }
    if (modal) modal.classList.add('active');
    if (window.lucide) window.lucide.createIcons();
  }

  function closeDeleteConfirm() {
    pendingDeleteCellId = null;
    const modal = document.getElementById('editor-delete-confirm-modal2');
    if (modal) modal.classList.remove('active');
  }

  function deleteCellById(cellId) {
    if (!graph || !cellId) return;
    const cell = graph.getCellById(cellId);
    if (!cell || cell.shape === 'swimlane-shape') return;

    isAdjustingLanes = true;
    try {
      if (cell.isNode && cell.isNode()) {
        const connectedEdges = typeof graph.getConnectedEdges === 'function' ? graph.getConnectedEdges(cell) : [];
        if (connectedEdges && connectedEdges.length > 0) {
          graph.removeCells(connectedEdges);
        }
      }
      graph.removeCell(cell);
      surecEditorSelectedId = null;
      hidePropertiesPanel();
      clearGraphSelection();
    } finally {
      isAdjustingLanes = false;
    }

    saveEditorState(true);
  }

  function getGraphLocalPoint(e) {
    if (graph && typeof graph.clientToLocal === 'function') {
      const point = graph.clientToLocal(e.clientX, e.clientY);
      return { x: point.x, y: point.y };
    }

    const container = document.getElementById('x6-graph-container');
    const rect = container.getBoundingClientRect();
    const zoom = graph && typeof graph.zoom === 'function' ? graph.zoom() : 1;
    return {
      x: (e.clientX - rect.left) / zoom,
      y: (e.clientY - rect.top) / zoom
    };
  }

  function selectNodesInRect(rect) {
    if (!graph) return;

    const selected = graph.getNodes()
      .filter(node => node.shape !== 'swimlane-shape')
      .filter(node => {
        const bbox = node.getBBox();
        return !(
          bbox.x + bbox.width < rect.x ||
          bbox.x > rect.x + rect.width ||
          bbox.y + bbox.height < rect.y ||
          bbox.y > rect.y + rect.height
        );
      });

    clearGraphSelection();
    if (selected.length > 0) {
      selectCells(selected);
    }
  }

  function bindManualRubberbandSelection() {
    const container = document.getElementById('x6-graph-container');
    if (!container) return;

    let box = document.getElementById('editor-rubberband-box2');
    if (!box) {
      box = document.createElement('div');
      box.id = 'editor-rubberband-box2';
      box.className = 'editor-rubberband-box';
      container.appendChild(box);
    }

    let isSelecting = false;
    let start = null;
    let latest = null;

    container.onmousedown = (e) => {
      if (e.button !== 0) return;
      if (e.target.closest('.x6-node, .x6-edge, .x6-port, .x6-widget-selection')) return;
      if (document.getElementById('editor-delete-confirm-modal2')?.classList.contains('active')) return;

      isSelecting = true;
      start = getGraphLocalPoint(e);
      latest = start;
      box.style.left = start.x + 'px';
      box.style.top = start.y + 'px';
      box.style.width = '0px';
      box.style.height = '0px';
      box.style.display = 'block';
      e.preventDefault();
    };

    if (manualRubberbandMoveHandler) {
      window.removeEventListener('mousemove', manualRubberbandMoveHandler);
    }
    if (manualRubberbandUpHandler) {
      window.removeEventListener('mouseup', manualRubberbandUpHandler);
    }

    manualRubberbandMoveHandler = (e) => {
      if (!isSelecting || !start) return;

      latest = getGraphLocalPoint(e);
      const x = Math.min(start.x, latest.x);
      const y = Math.min(start.y, latest.y);
      const width = Math.abs(latest.x - start.x);
      const height = Math.abs(latest.y - start.y);

      box.style.left = x + 'px';
      box.style.top = y + 'px';
      box.style.width = width + 'px';
      box.style.height = height + 'px';
      e.preventDefault();
    };

    manualRubberbandUpHandler = (e) => {
      if (!isSelecting || !start) return;

      latest = getGraphLocalPoint(e);
      const rect = {
        x: Math.min(start.x, latest.x),
        y: Math.min(start.y, latest.y),
        width: Math.abs(latest.x - start.x),
        height: Math.abs(latest.y - start.y)
      };

      box.style.display = 'none';
      isSelecting = false;
      start = null;
      latest = null;

      if (rect.width > 6 && rect.height > 6) {
        selectNodesInRect(rect);
      }
    };

    window.addEventListener('mousemove', manualRubberbandMoveHandler);
    window.addEventListener('mouseup', manualRubberbandUpHandler);
  }

  // Helper to safely get the cell ID as a string across different X6 parent object/string representations
  function getCellIdSafely(cellOrId) {
    if (!cellOrId) return '';
    if (typeof cellOrId === 'string') return cellOrId;
    if (typeof cellOrId.id === 'string') return cellOrId.id;
    if (typeof cellOrId.get === 'function') return cellOrId.get('id') || '';
    return '';
  }

  // Bind events for Graph cells and interaction
  function bindGraphEvents() {
    // 1. Selection changes
    graph.on('cell:selected', ({ cell }) => {
      if (cell.shape === 'swimlane-shape') {
        unselectCells(cell);
        return;
      }
      surecEditorSelectedId = cell.id;
      showPropertiesPanel(cell);
    });

    graph.on('cell:unselected', ({ cell }) => {
      if (!cell || cell.id === surecEditorSelectedId) {
        surecEditorSelectedId = null;
        hidePropertiesPanel();
      }
    });

    // 2. Double-click elements
    graph.on('node:dblclick', ({ node }) => {
      if (node.shape === 'swimlane-shape') return;
      selectCells(node);
    });

    // Double-click port to create and connect a new node of the same shape in that direction
    graph.on('node:port:dblclick', ({ e, node, port }) => {
      if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
      if (!node || node.shape === 'swimlane-shape') return;

      const type = node.getData()?.type || 'process';
      const pos = node.position();
      const size = node.size();
      
      let x = pos.x;
      let y = pos.y;
      let sourceAnchor = 'Right';
      let targetAnchor = 'Left';

      // Decide location and link anchors based on double-clicked port ID
      if (port === 'right') {
        x = pos.x + size.width + 120; // 120px gap
        y = pos.y;
        sourceAnchor = 'Right';
        targetAnchor = 'Left';
      } else if (port === 'left') {
        x = pos.x - size.width - 120;
        y = pos.y;
        sourceAnchor = 'Left';
        targetAnchor = 'Right';
      } else if (port === 'bottom') {
        x = pos.x;
        y = pos.y + size.height + 80; // 80px gap
        sourceAnchor = 'Bottom';
        targetAnchor = 'Top';
      } else if (port === 'top') {
        x = pos.x;
        y = pos.y - size.height - 80;
        sourceAnchor = 'Top';
        targetAnchor = 'Bottom';
      } else {
        return;
      }

      // Generate new node details
      const newId = 'node-' + Date.now();
      const theme = node.getData()?.color || 'default';
      const attrs = getNodeAttrs(type, theme, '');
      const assignedLaneId = calculateLaneIdByY(y);

      // Create new node with same type and visual styles
      const newNode = graph.addNode({
        id: newId,
        shape: node.shape,
        x,
        y,
        width: size.width,
        height: size.height,
        attrs,
        ports: getPortsConfig(),
        data: {
          code: '',
          desc: '',
          responsible: node.getData()?.responsible || '',
          type: type,
          color: theme,
          laneId: assignedLaneId
        },
        zIndex: 5
      });

      // Embed new node to its lane parent node
      const parentLaneNode = graph.getCellById(`swimlane-${assignedLaneId}`);
      if (parentLaneNode) {
        parentLaneNode.addChild(newNode);
      }

      // Add the edge connecting clicked port of current node to corresponding port of new node
      graph.addEdge({
        source: { cell: node.id, port: port },
        target: { cell: newId, port: targetAnchor.toLowerCase() },
        attrs: {
          line: {
            stroke: '#64748b',
            strokeWidth: 2,
            targetMarker: {
              name: 'block',
              width: 8,
              height: 8,
            },
          },
        },
        zIndex: 10
      });

      // Save the state of the editor
      saveEditorState(true);

      // Automatically select the new node and focus its label input
      clearGraphSelection();
      const selectionPlugin = graph.getPlugin ? graph.getPlugin('selection') : null;
      if (selectionPlugin && typeof selectionPlugin.select === 'function') {
        selectionPlugin.select(newNode);
      } else {
        // Fallback: trigger selection directly
        surecEditorSelectedId = newId;
        showPropertiesPanel(newNode);
      }

      setTimeout(() => {
        const labelInput = document.getElementById('prop-node-label2');
        if (labelInput) {
          labelInput.focus();
          labelInput.select();
        }
      }, 150);
    });

    // 3. Node moves / additions / deletions (Using Native X6 Embedding)
    graph.on('node:change:parent', ({ node, current }) => {
      if (node.shape === 'swimlane-shape') return;
      if (isAdjustingLanes) return;
      
      const parentId = getCellIdSafely(current);
      if (parentId) {
        const laneId = parentId.replace('swimlane-', '');
        node.updateData({ laneId });
      }
      saveEditorState(true);
    });

    graph.on('node:change:position', ({ node }) => {
      if (node.shape === 'swimlane-shape') return;
      if (isAdjustingLanes) return;
      rerouteEdgesForNode(node);
      saveEditorState(true);
    });

    graph.on('node:change:size', ({ node }) => {
      if (node.shape === 'swimlane-shape') return;
      if (isAdjustingLanes) return;
      saveEditorState(true);
    });

    // 4. Click swimlane to clear selection
    graph.on('node:click', ({ node }) => {
      if (node.shape === 'swimlane-shape') {
        clearGraphSelection();
        hidePropertiesPanel();
      }
    });

    graph.on('edge:connected', ({ edge }) => {
      if (!edge) return;
      const target = edge.getTarget();
      const source = edge.getSource();

      // Check if dropped on empty canvas space (target coordinates exist but no targetCell ID)
      if (target && !target.cell && typeof target.x === 'number' && typeof target.y === 'number') {
        const sourceNode = graph.getCellById(source.cell);
        if (!sourceNode) {
          graph.removeCell(edge);
          return;
        }

        const type = sourceNode.getData()?.type || 'process';
        const size = sourceNode.size();
        
        // Center the new node at the drop coordinates
        const x = target.x - (size.width / 2);
        const y = target.y - (size.height / 2);

        // Generate new node
        const newId = 'node-' + Date.now();
        const theme = sourceNode.getData()?.color || 'default';
        const attrs = getNodeAttrs(type, theme, '');
        const assignedLaneId = calculateLaneIdByY(y);

        const newNode = graph.addNode({
          id: newId,
          shape: sourceNode.shape,
          x,
          y,
          width: size.width,
          height: size.height,
          attrs,
          ports: getPortsConfig(),
          data: {
            code: '',
            desc: '',
            responsible: sourceNode.getData()?.responsible || '',
            type: type,
            color: theme,
            laneId: assignedLaneId
          },
          zIndex: 5
        });

        // Add to parent swimlane
        const parentLaneNode = graph.getCellById(`swimlane-${assignedLaneId}`);
        if (parentLaneNode) {
          parentLaneNode.addChild(newNode);
        }

        // Determine best target port on the new node relative to the source
        let targetPort = 'left';
        const sourceBox = sourceNode.getBBox();
        const dx = target.x - (sourceBox.x + sourceBox.width / 2);
        const dy = target.y - (sourceBox.y + sourceBox.height / 2);

        if (Math.abs(dx) >= Math.abs(dy)) {
          targetPort = dx >= 0 ? 'left' : 'right';
        } else {
          targetPort = dy >= 0 ? 'top' : 'bottom';
        }

        // Reconnect edge target to the new node port
        edge.setTarget({ cell: newId, port: targetPort });

        // Save editor state
        saveEditorState(true);

        // Auto-select the newly created node
        clearGraphSelection();
        const selectionPlugin = graph.getPlugin ? graph.getPlugin('selection') : null;
        if (selectionPlugin && typeof selectionPlugin.select === 'function') {
          selectionPlugin.select(newNode);
        } else {
          surecEditorSelectedId = newId;
          showPropertiesPanel(newNode);
        }

        setTimeout(() => {
          const labelInput = document.getElementById('prop-node-label2');
          if (labelInput) {
            labelInput.focus();
            labelInput.select();
          }
        }, 150);
      } else {
        // Normal cell connection: Reroute and save state
        graph.getNodes()
          .filter(node => node.shape !== 'swimlane-shape')
          .forEach(rerouteEdgesForNode);
        saveEditorState(true);
      }
    });

    graph.on('cell:added', ({ cell }) => {
      if (isAdjustingLanes) return;
      if (cell.shape === 'swimlane-shape') return;
      
      if (cell.isNode && cell.isNode()) {
        const parent = cell.getParent();
        const parentId = getCellIdSafely(parent);
        if (!parentId) {
          // Fallback: Snap to closest swimlane by absolute Y position
          const absoluteY = cell.position().y;
          const laneId = calculateLaneIdByY(absoluteY);
          const parentNode = graph.getCellById(`swimlane-${laneId}`);
          if (parentNode) {
            isAdjustingLanes = true;
            try {
              parentNode.addChild(cell);
              cell.updateData({ laneId });
            } finally {
              isAdjustingLanes = false;
            }
          }
        } else {
          const laneId = parentId.replace('swimlane-', '');
          cell.updateData({ laneId });
        }
      }
      saveEditorState(true);
    });

    graph.on('cell:removed', ({ cell }) => {
      if (isAdjustingLanes) return;
      if (cell.shape === 'swimlane-shape') return;
      if (surecEditorSelectedId) {
        const stillExists = graph.getCellById(surecEditorSelectedId);
        if (!stillExists) {
          surecEditorSelectedId = null;
          hidePropertiesPanel();
        }
      }
      saveEditorState(true);
    });

    // 4. Click empty canvas
    graph.on('blank:click', () => {
      clearGraphSelection();
      hidePropertiesPanel();
    });
  }

  // Bind HTML controls, buttons and Drag & Drop events
  function bindUIEvents() {
    // Palette drag events
    const paletteItems = document.querySelectorAll('#view-surec-editoru2 .editor-palette-item');
    paletteItems.forEach(item => {
      item.addEventListener('mousedown', (e) => {
        const shapeType = item.getAttribute('data-shape-type');
        let shapeName = 'rect';
        let width = 140;
        let height = 60;

        if (shapeType === 'start') {
          shapeName = 'rect';
        } else if (shapeType === 'process') {
          shapeName = 'rect';
        } else if (shapeType === 'subprocess') {
          shapeName = 'subprocess-shape';
        } else if (shapeType === 'decision') {
          shapeName = 'polygon';
          width = 100;
          height = 100;
        } else if (shapeType === 'document') {
          shapeName = 'document-shape';
        } else if (shapeType === 'data') {
          shapeName = 'data-shape';
        }

        const labelMap = { start: "Başlangıç", process: "Sürec Adımı", decision: "Karar?", subprocess: "Alt Süreç", document: "Belge", data: "Veri" };
        const codeMap = { start: "BAŞLA", process: "S-" + (graph.getNodes().filter(n => n.shape !== 'swimlane-shape' && n.getData()?.type === 'process').length + 1), decision: "K-1", subprocess: "AS-1", document: "DOC", data: "DB" };

        const targetNode = graph.createNode({
          shape: shapeName,
          width: width,
          height: height,
          attrs: getNodeAttrs(shapeType, 'default', labelMap[shapeType]),
          ports: getPortsConfig(),
          data: {
            code: codeMap[shapeType],
            desc: '',
            responsible: '',
            type: shapeType,
            color: 'default'
          },
          zIndex: 5
        });

        if (dnd) {
          dnd.start(targetNode, e);
        }
      });
    });

    // Back to ayarlar button
    const btnBack = document.getElementById('editor-btn-back2');
    if (btnBack) {
      btnBack.onclick = function() {
        const backView = window.surecEditorBackView || 'ayarlar';
        navigateToView(backView);
      };
    }

    // Zoom buttons
    const btnZoomIn = document.getElementById('editor-zoom-in2');
    if (btnZoomIn) {
      btnZoomIn.onclick = () => {
        const zoom = Math.min(1.5, graph.zoom() + 0.1);
        graph.zoomTo(zoom);
        document.getElementById('editor-zoom-text2').textContent = Math.round(zoom * 100) + '%';
      };
    }

    const btnZoomOut = document.getElementById('editor-zoom-out2');
    if (btnZoomOut) {
      btnZoomOut.onclick = () => {
        const zoom = Math.max(0.5, graph.zoom() - 0.1);
        graph.zoomTo(zoom);
        document.getElementById('editor-zoom-text2').textContent = Math.round(zoom * 100) + '%';
      };
    }

    const btnZoomFit = document.getElementById('editor-zoom-fit2');
    if (btnZoomFit) {
      btnZoomFit.onclick = () => {
        graph.zoomTo(1.0);
        document.getElementById('editor-zoom-text2').textContent = '100%';
      };
    }

    // Undo / Redo
    const btnUndo = document.getElementById('editor-btn-undo2');
    if (btnUndo) {
      btnUndo.onclick = () => {
        if (surecEditorHistory.length > 1) {
          const current = surecEditorHistory.pop();
          surecEditorRedoHistory.push(current);
          const previous = surecEditorHistory[surecEditorHistory.length - 1];
          restoreEditorStateFromHistory(previous);
        }
      };
    }

    const btnRedo = document.getElementById('editor-btn-redo2');
    if (btnRedo) {
      btnRedo.onclick = () => {
        if (surecEditorRedoHistory.length > 0) {
          const next = surecEditorRedoHistory.pop();
          surecEditorHistory.push(next);
          restoreEditorStateFromHistory(next);
        }
      };
    }

    // Clear Canvas
    const btnClear = document.getElementById('editor-btn-clear2');
    if (btnClear) {
      btnClear.onclick = () => {
        const choice = confirm("Süreç çizimini tamamen sıfırlayıp orijinal kusursuz şablona geri döndürmek istediğinize emin misiniz?\n\n(Bu işlem hafızadaki tüm kopyaları silecek ve tertemiz bir başlangıç yapacaktır.)");
        if (choice) {
          const defaultTemplate = {
            lanes: [
              { id: "lane-1", title: "Süreç Sahibi", color: "blue", order: 0, height: 180 },
              { id: "lane-2", title: "Süreç Ekibi", color: "green", order: 1, height: 180 },
              { id: "lane-3", title: "İlgili Birimler", color: "orange", order: 2, height: 180 },
              { id: "lane-4", title: "Yönetim", color: "purple", order: 3, height: 180 }
            ],
            nodes: [
              { id: "node-1", type: "start", label: "Kapsam Belirleme ve Planlama", code: "BAŞLA", laneId: "lane-1", x: 80, y: 60, responsible: "Yönetici" },
              { id: "node-2", type: "process", label: "Risk Değerlendirmesi", code: "S-1", laneId: "lane-2", x: 260, y: 240, responsible: "Denetçi" },
              { id: "node-3", type: "process", label: "Kontrollerin Belirlenmesi", code: "S-2", laneId: "lane-2", x: 480, y: 240, responsible: "Denetçi" },
              { id: "node-4", type: "process", label: "Uygulama Planı Oluşturma", code: "S-3", laneId: "lane-2", x: 700, y: 240, responsible: "Denetçi" },
              { id: "node-5", type: "process", label: "Kontrollerin Uygulanması", code: "S-4", laneId: "lane-3", x: 700, y: 420, responsible: "İlgili Departmanlar" },
              { id: "node-6", type: "process", label: "İzleme ve Ölçüm", code: "S-5", laneId: "lane-3", x: 920, y: 420, responsible: "Kalite" },
              { id: "node-7", type: "decision", label: "Değerlendirme Sonucu Uygun mu?", code: "K-1", laneId: "lane-3", x: 1140, y: 400, responsible: "Kalite" },
              { id: "node-8", type: "process", label: "Performans Değerlendirme ve Raporlama", code: "S-6", laneId: "lane-2", x: 1140, y: 240, responsible: "Denetçi" },
              { id: "node-9", type: "subprocess", label: "Yönetimin Gözden Geçirmesi", code: "AS-1", laneId: "lane-4", x: 1360, y: 600, responsible: "Yönetici" },
              { id: "node-10", type: "start", label: "Bitiş", code: "BİTİR", laneId: "lane-1", x: 1480, y: 60, responsible: "Yönetici" }
            ],
            connections: [
              { sourceId: "node-1", targetId: "node-2", sourceAnchor: "Right", targetAnchor: "Left" },
              { sourceId: "node-2", targetId: "node-3", sourceAnchor: "Right", targetAnchor: "Left" },
              { sourceId: "node-3", targetId: "node-4", sourceAnchor: "Right", targetAnchor: "Left" },
              { sourceId: "node-4", targetId: "node-5", sourceAnchor: "Bottom", targetAnchor: "Top" },
              { sourceId: "node-5", targetId: "node-6", sourceAnchor: "Right", targetAnchor: "Left" },
              { sourceId: "node-6", targetId: "node-7", sourceAnchor: "Right", targetAnchor: "Left" },
              { sourceId: "node-7", targetId: "node-8", sourceAnchor: "Top", targetAnchor: "Bottom", label: "Evet" },
              { sourceId: "node-7", targetId: "node-5", sourceAnchor: "Left", targetAnchor: "Bottom", label: "Hayır" },
              { sourceId: "node-8", targetId: "node-9", sourceAnchor: "Right", targetAnchor: "Top" },
              { sourceId: "node-9", targetId: "node-10", sourceAnchor: "Top", targetAnchor: "Bottom" }
            ]
          };
          loadStateDirectly(defaultTemplate);
          saveEditorState(true);
          showToast("Süreç şeması başarıyla orijinal şablona sıfırlandı!", "success");
        }
      };
    }

    if (btnClear) {
      btnClear.onclick = () => {
        document.getElementById('editor-clear-confirm-modal2')?.classList.add('active');
        if (window.lucide) window.lucide.createIcons();
      };
    }

    const clearModal = document.getElementById('editor-clear-confirm-modal2');
    const clearCancel = document.getElementById('editor-clear-confirm-cancel2');
    const clearOk = document.getElementById('editor-clear-confirm-ok2');
    if (clearCancel) clearCancel.onclick = () => clearModal?.classList.remove('active');
    if (clearModal) {
      clearModal.onclick = (e) => {
        if (e.target === clearModal) clearModal.classList.remove('active');
      };
    }
    if (clearOk) {
      clearOk.onclick = () => {
        clearModal?.classList.remove('active');
        resetEditorToDefaultTemplate();
      };
    }

    // Save Button
    const btnSave = document.getElementById('editor-btn-save2');
    if (btnSave) {
      btnSave.onclick = () => {
        saveEditorState(true);
        showToast("Sürec şeması başarıyla kaydedildi.", "success");
      };
    }

    // Preview JSON Button
    const btnPreview = document.getElementById('editor-btn-preview2');
    if (btnPreview) {
      btnPreview.onclick = () => {
        const state = getSerializedState();
        document.getElementById('preview-total-lanes2').textContent = state.lanes.length;
        document.getElementById('preview-total-nodes2').textContent = state.nodes.length;
        document.getElementById('preview-total-connections2').textContent = state.connections.length;
        document.getElementById('editor-preview-json-data2').textContent = JSON.stringify(state, null, 2);

        document.getElementById('editor-preview-modal2').classList.add('active');
      };
    }

    // Copy JSON Button
    const btnCopyJson = document.getElementById('editor-btn-copy-json2');
    if (btnCopyJson) {
      btnCopyJson.onclick = () => {
        const jsonText = document.getElementById('editor-preview-json-data2').textContent;
        navigator.clipboard.writeText(jsonText).then(() => {
          showToast("JSON şeması panoya kopyalandı.", "success");
        });
      };
    }

    // Close preview modal
    const previewClose = document.getElementById('editor-preview-modal-close2');
    const previewOk = document.getElementById('editor-preview-modal-ok2');
    const previewModal = document.getElementById('editor-preview-modal2');
    if (previewClose) previewClose.onclick = () => previewModal.classList.remove('active');
    if (previewOk) previewOk.onclick = () => previewModal.classList.remove('active');

    // Add swimlane button (Inline add)
    const btnAddLane = document.getElementById('editor-btn-add-lane2');
    if (btnAddLane) {
      btnAddLane.onclick = () => {
        const newId = "lane-" + Date.now();
        surecEditorLanes.push({
          id: newId,
          title: "Yeni Kulvar",
          color: "blue",
          height: 180,
          order: surecEditorLanes.length
        });
        
        // Resize canvas and graph
        const totalHeight = surecEditorLanes.reduce((sum, l) => sum + (l.height || laneHeight), 0);
        const canvasEl = document.getElementById('editor-canvas2');
        if (canvasEl) {
          canvasEl.style.height = totalHeight + "px";
        }
        graph.resize(4000, totalHeight);

        window.editLaneInline2(newId);
      };
    }

    // Sidebar properties inputs change events
    const propLabelInput = document.getElementById('prop-node-label2');
    if (propLabelInput) {
      propLabelInput.oninput = () => {
        if (!surecEditorSelectedId) return;
        const cell = graph.getCellById(surecEditorSelectedId);
        if (cell) {
          if (cell.isNode()) {
            cell.attr('label/text', propLabelInput.value);
            autoFitNodeSize(cell, propLabelInput.value);
          } else if (cell.isEdge()) {
            cell.setLabels([{ attrs: { text: { text: propLabelInput.value } } }]);
          }
          saveEditorState(true);
        }
      };
    }

    const propCodeInput = document.getElementById('prop-node-code2');
    if (propCodeInput) {
      propCodeInput.oninput = () => {
        if (!surecEditorSelectedId) return;
        const cell = graph.getCellById(surecEditorSelectedId);
        if (cell && cell.isNode()) {
          const data = cell.getData() || {};
          data.code = propCodeInput.value;
          cell.setData(data);
          saveEditorState(true);
        }
      };
    }

    const propDescInput = document.getElementById('prop-node-desc2');
    if (propDescInput) {
      propDescInput.oninput = () => {
        if (!surecEditorSelectedId) return;
        const cell = graph.getCellById(surecEditorSelectedId);
        if (cell && cell.isNode()) {
          const data = cell.getData() || {};
          data.desc = propDescInput.value;
          cell.setData(data);
          saveEditorState(true);
        }
      };
    }

    const propRespSelect = document.getElementById('prop-node-responsible2');
    if (propRespSelect) {
      propRespSelect.onchange = () => {
        if (!surecEditorSelectedId) return;
        const cell = graph.getCellById(surecEditorSelectedId);
        if (cell && cell.isNode()) {
          const data = cell.getData() || {};
          data.responsible = propRespSelect.value;
          cell.setData(data);
          saveEditorState(true);
        }
      };
    }

    // Properties Close Button
    const propCloseBtn = document.getElementById('editor-prop-close-btn2');
    if (propCloseBtn) {
      propCloseBtn.onclick = () => {
        clearGraphSelection();
        hidePropertiesPanel();
      };
    }

    // Properties Deletion Button
    const propDeleteBtn = document.getElementById('prop-btn-delete-node2');
    if (propDeleteBtn) {
      propDeleteBtn.onclick = () => {
        if (!surecEditorSelectedId) return;
        const cell = graph.getCellById(surecEditorSelectedId);
        if (cell) {
          if (confirm(cell.isNode() ? "Bu şekli silmek istediğinize emin misiniz?" : "Bu bağlantıyı silmek istediğinize emin misiniz?")) {
            graph.removeCell(cell);
            hidePropertiesPanel();
            saveEditorState(true);
          }
        }
      };
    }

    if (propDeleteBtn) {
      propDeleteBtn.onclick = () => {
        const cell = getSelectedCell();
        if (cell) openDeleteConfirm(cell);
      };
    }

    const deleteModal = document.getElementById('editor-delete-confirm-modal2');
    const deleteCancel = document.getElementById('editor-delete-confirm-cancel2');
    const deleteOk = document.getElementById('editor-delete-confirm-ok2');
    if (deleteCancel) deleteCancel.onclick = closeDeleteConfirm;
    if (deleteModal) {
      deleteModal.onclick = (e) => {
        if (e.target === deleteModal) closeDeleteConfirm();
      };
    }
    if (deleteOk) {
      deleteOk.onclick = () => {
        const cellId = pendingDeleteCellId;
        closeDeleteConfirm();
        deleteCellById(cellId);
      };
    }

    if (window.surecEditorKeydownHandler2) {
      document.removeEventListener('keydown', window.surecEditorKeydownHandler2);
    }
    window.surecEditorKeydownHandler2 = (e) => {
      const active = document.activeElement;
      const isTyping = active && ['INPUT', 'TEXTAREA', 'SELECT'].includes(active.tagName);
      const deleteModalOpen = document.getElementById('editor-delete-confirm-modal2')?.classList.contains('active');

      if (deleteModalOpen && e.key === 'Escape') {
        e.preventDefault();
        closeDeleteConfirm();
        return;
      }

      if (deleteModalOpen && e.key === 'Enter') {
        e.preventDefault();
        document.getElementById('editor-delete-confirm-ok2')?.click();
        return;
      }

      if (isTyping || deleteModalOpen) return;

      if (e.key === 'Delete' || e.key === 'Backspace') {
        const cell = getSelectedCell();
        if (cell) {
          e.preventDefault();
          openDeleteConfirm(cell);
        }
      }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        document.getElementById('editor-btn-undo2')?.click();
      }

      if ((e.ctrlKey || e.metaKey) && (e.key.toLowerCase() === 'y' || (e.shiftKey && e.key.toLowerCase() === 'z'))) {
        e.preventDefault();
        document.getElementById('editor-btn-redo2')?.click();
      }
    };
    document.addEventListener('keydown', window.surecEditorKeydownHandler2);

    // Color theme pickers
    const colorPickerDots = document.querySelectorAll('#editor-properties-panel2 .color-dot');
    colorPickerDots.forEach(dot => {
      dot.onclick = () => {
        if (!surecEditorSelectedId) return;
        const cell = graph.getCellById(surecEditorSelectedId);
        if (cell && cell.isNode()) {
          const colorName = dot.getAttribute('data-color');
          
          colorPickerDots.forEach(d => d.classList.remove('active'));
          dot.classList.add('active');

          const data = cell.getData() || {};
          data.color = colorName;
          cell.setData(data);

          const newAttrs = getNodeAttrs(data.type, colorName, cell.attr('label/text'));
          cell.setAttrs(newAttrs);

          saveEditorState(true);
        }
      };
    });

    // Minimap navigation and viewport tracking events
    const canvasWrapper = document.getElementById('editor-canvas-wrapper2');
    if (canvasWrapper) {
      canvasWrapper.onscroll = () => {
        updateMinimapViewport();
      };
    }

    let isDraggingMinimap = false;
    const minimapEl = document.getElementById('editor-minimap2');
    if (minimapEl) {
      const handleMinimapNavigate = (e) => {
        const wrapper = document.getElementById('editor-canvas-wrapper2');
        if (!wrapper) return;
        const rect = minimapEl.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const clickY = e.clientY - rect.top;

        const totalWidth = 4000;
        const totalHeight = surecEditorLanes.reduce((sum, l) => sum + (l.height || laneHeight), 0);
        const mWidth = minimapEl.clientWidth || 248;
        const mHeight = minimapEl.clientHeight || 120;

        const scaleX = mWidth / totalWidth;
        const scaleY = mHeight / totalHeight;

        const targetScrollLeft = (clickX / scaleX) - (wrapper.clientWidth / 2);
        const targetScrollTop = (clickY / scaleY) - (wrapper.clientHeight / 2);

        wrapper.scrollLeft = targetScrollLeft;
        wrapper.scrollTop = targetScrollTop;
        updateMinimapViewport();
      };

      minimapEl.onmousedown = (e) => {
        isDraggingMinimap = true;
        handleMinimapNavigate(e);
      };

      window.addEventListener('mousemove', (e) => {
        if (isDraggingMinimap) {
          handleMinimapNavigate(e);
        }
      });

      window.addEventListener('mouseup', () => {
        isDraggingMinimap = false;
      });
    }

    // ----------------------------------------------------
    // Export PNG
    // ----------------------------------------------------
    const btnExportPng = document.getElementById('editor-btn-export-png2');
    if (btnExportPng) {
      btnExportPng.onclick = async function() {
        showGlobalLoader("Görsel dışa aktarılıyor...");
        try {
          // Get exact sizes of elements to restrict bounding box width dynamically (ignoring background swimlanes)
          const nodes = graph.getNodes().filter(n => n.shape !== 'swimlane-shape');
          let maxX = 1200; // minimum width
          nodes.forEach(n => {
            const bbox = n.getBBox();
            if (bbox.x + bbox.width > maxX) {
              maxX = bbox.x + bbox.width;
            }
          });
          const exportWidth = Math.min(4000, maxX + 100); // add padding, cap at 4000px
          const totalHeight = surecEditorLanes.reduce((sum, l) => sum + (l.height || laneHeight), 0);

          // Use native X6 Export plugin to generate the PNG data URI
          const exportPlugin = graph.getPlugin('export') || graph;
          if (typeof exportPlugin.toPNG !== 'function') {
            throw new Error("Export plugin kütüphanesi hazır değil.");
          }

          const imgData = await new Promise((resolve, reject) => {
            try {
              exportPlugin.toPNG((uri) => {
                if (uri) resolve(uri);
                else reject(new Error("PNG veri adresi oluşturulamadı."));
              }, {
                width: exportWidth,
                height: totalHeight,
                viewBox: {
                  x: 0,
                  y: 0,
                  width: exportWidth,
                  height: totalHeight
                },
                backgroundColor: '#ffffff',
                quality: 1,
                ratio: 2,
                copyStyles: true
              });
            } catch (err) {
              reject(err);
            }
          });

          // Download trigger
          const link = document.createElement('a');
          link.download = 'surec-semasi.png';
          link.href = imgData;
          link.click();
          showToast("PNG görseli indirildi.", "success");
        } catch (e) {
          console.error("Export PNG error:", e);
          showToast("PNG oluşturulurken bir hata meydana geldi!", "error");
        } finally {
          hideGlobalLoader();
        }
      };
    }

    // ----------------------------------------------------
    // Export PDF
    // ----------------------------------------------------
    const btnExportPdf = document.getElementById('editor-btn-export-pdf2');
    if (btnExportPdf) {
      btnExportPdf.onclick = async function() {
        showGlobalLoader("PDF dökümanı hazırlanıyor...");
        try {
          // Get exact sizes of elements to restrict bounding box width dynamically (ignoring background swimlanes)
          const nodes = graph.getNodes().filter(n => n.shape !== 'swimlane-shape');
          let maxX = 1200; // minimum width
          nodes.forEach(n => {
            const bbox = n.getBBox();
            if (bbox.x + bbox.width > maxX) {
              maxX = bbox.x + bbox.width;
            }
          });
          const exportWidth = Math.min(4000, maxX + 100); // add padding, cap at 4000px
          const totalHeight = surecEditorLanes.reduce((sum, l) => sum + (l.height || laneHeight), 0);

          // Use native X6 Export plugin to generate the PNG data URI for PDF rendering
          const exportPlugin = graph.getPlugin('export') || graph;
          if (typeof exportPlugin.toPNG !== 'function') {
            throw new Error("Export plugin kütüphanesi hazır değil.");
          }

          const imgData = await new Promise((resolve, reject) => {
            try {
              exportPlugin.toPNG((uri) => {
                if (uri) resolve(uri);
                else reject(new Error("PDF için görsel oluşturulamadı."));
              }, {
                width: exportWidth,
                height: totalHeight,
                viewBox: {
                  x: 0,
                  y: 0,
                  width: exportWidth,
                  height: totalHeight
                },
                backgroundColor: '#ffffff',
                quality: 1,
                ratio: 2,
                copyStyles: true
              });
            } catch (err) {
              reject(err);
            }
          });

          // PDF Landscape A4 Page layout math
          const pageWidth = 297; // A4 Width in mm
          const pageHeight = 210; // A4 Height in mm
          const margin = 10; // margin in mm
          const maxW = pageWidth - 2 * margin; // 277mm
          const maxH = pageHeight - 2 * margin; // 190mm
          
          let w = maxW;
          let h = (totalHeight * w) / exportWidth;
          if (h > maxH) {
            h = maxH;
            w = (exportWidth * h) / totalHeight;
          }
          
          const x = (pageWidth - w) / 2;
          const y = (pageHeight - h) / 2;

          const jsPDFClass = (window.jspdf && window.jspdf.jsPDF) || window.jsPDF;
          if (!jsPDFClass) {
            throw new Error("jsPDF kütüphanesi yüklenemedi.");
          }

          const doc = new jsPDFClass({
            orientation: 'landscape',
            unit: 'mm',
            format: 'a4'
          });

          doc.addImage(imgData, 'PNG', x, y, w, h);
          doc.save('surec-semasi.pdf');
          showToast("PDF dosyası indirildi.", "success");
        } catch (e) {
          console.error("Export PDF error:", e);
          showToast("PDF oluşturulurken bir hata meydana geldi!", "error");
        } finally {
          hideGlobalLoader();
        }
      };
    }
  }

  // Load a full JSON state directly into graph cells
  function loadStateDirectly(state) {
    if (!graph) return;
    
    isAdjustingLanes = true;
    try {
      // Bulletproof dual-stage graph clearance
      try {
        if (typeof graph.clearCells === 'function') {
          graph.clearCells();
        } else if (typeof graph.clear === 'function') {
          graph.clear();
        } else {
          const cells = graph.getCells() || [];
          if (cells.length > 0) {
            graph.removeCells(cells, { deep: true });
          }
        }
      } catch (e) {
        console.warn("graph clear failed:", e);
      }

      surecEditorLanes = state.lanes || [];
      surecEditorLanes.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
      resizeCanvasToLaneHeight(surecEditorLanes);
      
      // Repaint lanes layout
      renderLanes();

      // Recreate X6 nodes (with unique ID safeguard)
      const uniqueNodes = [];
      const seenIds = new Set();
      (state.nodes || []).forEach(node => {
        if (!node.id || seenIds.has(node.id)) return;
        seenIds.add(node.id);
        uniqueNodes.push(node);
      });

      uniqueNodes.forEach(createOrUpdateNodeFromState);

      // Recreate X6 connections
      (state.connections || []).forEach(createOrUpdateEdgeFromState);
    } finally {
      isAdjustingLanes = false;
    }
  }

  // Update undo/redo button states
  function updateUndoRedoButtons() {
    const btnUndo = document.getElementById('editor-btn-undo2');
    const btnRedo = document.getElementById('editor-btn-redo2');
    
    if (btnUndo) btnUndo.disabled = surecEditorHistory.length <= 1;
    if (btnRedo) btnRedo.disabled = surecEditorRedoHistory.length === 0;
  }

  // Adjust node absolute Y positions based on new lane offsets and sizes mathematically
  function adjustNodePositionsForLanes(oldLanes, newLanes, nodes) {
    if (!oldLanes || !newLanes || !nodes) return;

    nodes.forEach(node => {
      const laneId = node.laneId || calculateLaneIdByY(node.y);
      
      let targetLaneId = laneId;
      if (!newLanes.some(l => l.id === targetLaneId)) {
        // Lane was deleted! Find the closest remaining lane by old absolute Y position
        targetLaneId = calculateLaneIdByY(node.y);
      }

      const oldTop = getLaneTop(laneId, oldLanes);
      const newTop = getLaneTop(targetLaneId, newLanes);
      
      const relativeY = node.y - oldTop;
      node.y = newTop + relativeY;
      node.laneId = targetLaneId; // lock in the new lane assignment
    });
  }

  // Helper to calculate top Y position of a lane in a given lane list
  function getLaneTop(laneId, lanesList) {
    let top = 0;
    for (let l of lanesList) {
      if (l.id === laneId) return top;
      top += l.height || laneHeight;
    }
    return top;
  }

  function calculateLaneIdByYInList(y, lanesList) {
    const sorted = [...(lanesList || [])].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    let cumulativeTop = 0;
    let laneId = sorted.length > 0 ? sorted[0].id : "lane-1";

    for (let i = 0; i < sorted.length; i++) {
      const lane = sorted[i];
      const h = lane.height || laneHeight;
      if (y >= cumulativeTop && y < cumulativeTop + h) {
        laneId = lane.id;
        break;
      }
      cumulativeTop += h;
    }

    if (y >= cumulativeTop && sorted.length > 0) {
      laneId = sorted[sorted.length - 1].id;
    }
    return laneId;
  }

  function applyLaneLayoutToGraph(oldLanes, newLanes) {
    if (!graph || !oldLanes || !newLanes) return;

    const wasAdjusting = isAdjustingLanes;
    isAdjustingLanes = true;
    try {
      graph.getNodes()
        .filter(node => node.shape !== 'swimlane-shape')
        .forEach(node => {
          const data = node.getData() || {};
          const pos = node.position();
          const oldLaneId = data.laneId || calculateLaneIdByYInList(pos.y, oldLanes);
          const targetLaneId = newLanes.some(l => l.id === oldLaneId)
            ? oldLaneId
            : calculateLaneIdByYInList(pos.y, newLanes);

          const oldTop = getLaneTop(oldLaneId, oldLanes);
          const newTop = getLaneTop(targetLaneId, newLanes);
          const newY = newTop + (pos.y - oldTop);
          const parentNode = graph.getCellById(`swimlane-${targetLaneId}`);

          if (parentNode && getCellIdSafely(node.getParent()) !== parentNode.id) {
            const oldParent = node.getParent();
            if (oldParent && typeof oldParent.removeChild === 'function') {
              oldParent.removeChild(node);
            }
            parentNode.addChild(node);
          }

          node.position(pos.x, newY);
          node.updateData({ laneId: targetLaneId });
        });
    } finally {
      isAdjustingLanes = wasAdjusting;
    }
  }

  // Render swimlanes HTML background & sidebar left config controls
  function renderLanes() {
    const lanesBg = document.getElementById('editor-lanes-bg2');
    const lanesList = document.getElementById('editor-sidebar-lanes-list2');

    // Ensure lanes are sorted by order before building layout
    surecEditorLanes.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

    if (lanesBg) lanesBg.innerHTML = '';
    if (lanesList) lanesList.innerHTML = '';

    const wasAdjusting = isAdjustingLanes;
    isAdjustingLanes = true;
    try {
      if (graph) {
        // 1. Identify and remove any swimlane nodes that are no longer in our list (deleted lanes)
        const currentLaneIds = new Set(surecEditorLanes.map(l => `swimlane-${l.id}`));
        const allSwimlaneNodes = graph.getNodes().filter(n => n.shape === 'swimlane-shape');
        
        allSwimlaneNodes.forEach(laneNode => {
          if (!currentLaneIds.has(laneNode.id)) {
            // Lane was deleted! Detach and snap children first
            const children = laneNode.getChildren() || [];
            children.forEach(child => {
              // Get absolute Y position before detachment
              const absoluteY = child.position().y;
              laneNode.removeChild(child);
              
              // Move child to absolute position
              child.position(child.position().x, absoluteY);
              
              // Snap to nearest lane
              const targetLaneId = calculateLaneIdByY(absoluteY);
              const newParentNode = graph.getCellById(`swimlane-${targetLaneId}`);
              if (newParentNode) {
                newParentNode.addChild(child);
                child.position(child.position().x, absoluteY);
                child.updateData({ laneId: targetLaneId });
              }
            });
            // Safely remove the swimlane background cell
            graph.removeCell(laneNode);
          }
        });
      }

      const laneBgColors = {
        blue: 'rgba(59, 130, 246, 0.05)',
        green: 'rgba(16, 185, 129, 0.05)',
        orange: 'rgba(245, 158, 11, 0.05)',
        purple: 'rgba(139, 92, 246, 0.05)',
        red: 'rgba(239, 68, 68, 0.05)',
        teal: 'rgba(6, 182, 212, 0.05)'
      };

      const headerSolidColors = {
        blue: '#3b82f6',
        green: '#10b981',
        orange: '#f59e0b',
        purple: '#8b5cf6',
        red: '#ef4444',
        teal: '#06b6d4'
      };

      let cumulativeTop = 0;

      surecEditorLanes.forEach((lane, idx) => {
        const laneH = lane.height || laneHeight;

        // 2. Render or Update swimlane nodes in-place to keep children and edges perfectly intact
        if (graph) {
          const laneNodeId = `swimlane-${lane.id}`;
          let laneNode = graph.getCellById(laneNodeId);

          if (laneNode) {
            // Update position and size using safe cross-version API calls
            laneNode.position(0, cumulativeTop);
            if (typeof laneNode.resize === 'function') {
              laneNode.resize(4000, laneH);
            } else {
              laneNode.size(4000, laneH);
            }
            
            // Update attributes (title and colors)
            laneNode.attr('title/text', lane.title);
            laneNode.attr('body/fill', laneBgColors[lane.color] || laneBgColors.blue);
            laneNode.attr('header/fill', headerSolidColors[lane.color] || headerSolidColors.blue);
          } else {
            // Create a new swimlane node
            graph.addNode({
              id: laneNodeId,
              shape: 'swimlane-shape',
              x: 0,
              y: cumulativeTop,
              width: 4000,
              height: laneH,
              zIndex: 1,
              draggable: false,
              selectable: false,
              attrs: {
                body: {
                  refWidth: '100%',
                  refHeight: '100%',
                  fill: laneBgColors[lane.color] || laneBgColors.blue,
                  stroke: 'rgba(148, 163, 184, 0.3)',
                  strokeWidth: 2,
                  strokeDasharray: '5,5'
                },
                header: {
                  width: 50,
                  refHeight: '100%',
                  fill: headerSolidColors[lane.color] || headerSolidColors.blue,
                  stroke: 'none',
                  strokeWidth: 0
                },
                title: {
                  text: lane.title,
                  refX: 25,
                  refY: 0.5
                }
              }
            });
          }
        }



        cumulativeTop += laneH;

        // 3. Render sidebar left lane management list
        if (lanesList) {
          const laneItem = document.createElement('div');
          laneItem.className = 'editor-lane-item';
          if (surecEditorEditingLaneId === lane.id) {
            laneItem.classList.add('editing');
            laneItem.style.flexDirection = 'column';
            laneItem.style.alignItems = 'stretch';
            laneItem.innerHTML = `
              <div class="u-36838c76" style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
                <input type="text" class="editor-lane-inline-input" id="lane-edit-input-${lane.id}" value="${lane.title}" style="flex:1 !important; min-width:0 !important; height:28px; padding:0 8px; border:1px solid var(--border-color); border-radius:4px; font-size:12px;" />
                <input type="number" class="editor-lane-inline-input" id="lane-edit-height-${lane.id}" value="${lane.height || 180}" style="flex:none !important; width:55px !important; height:28px; padding:0 4px; border:1px solid var(--border-color); border-radius:4px; font-size:12px; text-align:center;" placeholder="px" title="Yükseklik" />
              </div>
              <div class="u-f4d0bb00" style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
                <div class="u-3407e324" style="display:flex; gap:4px;">
                  <button class="color-dot blue sm ${lane.color==='blue'?'active':''}" onclick="window.updateLaneColor2('${lane.id}', 'blue')"></button>
                  <button class="color-dot green sm ${lane.color==='green'?'active':''}" onclick="window.updateLaneColor2('${lane.id}', 'green')"></button>
                  <button class="color-dot orange sm ${lane.color==='orange'?'active':''}" onclick="window.updateLaneColor2('${lane.id}', 'orange')"></button>
                  <button class="color-dot purple sm ${lane.color==='purple'?'active':''}" onclick="window.updateLaneColor2('${lane.id}', 'purple')"></button>
                  <button class="color-dot red sm ${lane.color==='red'?'active':''}" onclick="window.updateLaneColor2('${lane.id}', 'red')"></button>
                </div>
                <div class="u-10255b6a" style="display:flex; gap:6px;">
                  <button class="btn btn-secondary btn-xs" onclick="window.cancelLaneEdit2()"><i data-lucide="x" style="width:12px; height:12px;"></i></button>
                  <button class="btn btn-primary btn-xs" onclick="window.saveLaneEdit2('${lane.id}')"><i data-lucide="check" style="width:12px; height:12px;"></i></button>
                </div>
              </div>
            `;
          } else {
            laneItem.innerHTML = `
              <div class="editor-lane-item-left">
                <div class="editor-lane-color-indicator ${lane.color || 'blue'}"></div>
                <span class="editor-lane-item-name">${lane.title}</span>
                <span class="editor-lane-item-height" style="color:var(--text-muted); font-size:10px; margin-left:4px;">(${lane.height || laneHeight}px)</span>
              </div>
              <div class="editor-lane-item-actions">
                <button class="editor-lane-action-btn" onclick="window.moveLaneUp2('${lane.id}')" title="Yukarı Taşı" ${idx === 0 ? 'disabled' : ''}>
                  <i data-lucide="chevron-up" style="width:11px; height:11px;"></i>
                </button>
                <button class="editor-lane-action-btn" onclick="window.moveLaneDown2('${lane.id}')" title="Aşağı Taşı" ${idx === surecEditorLanes.length - 1 ? 'disabled' : ''}>
                  <i data-lucide="chevron-down" style="width:11px; height:11px;"></i>
                </button>
                <button class="editor-lane-action-btn" onclick="window.editLaneInline2('${lane.id}')" title="Düzenle">
                  <i data-lucide="edit-2" style="width:11px; height:11px;"></i>
                </button>
                <button class="editor-lane-action-btn delete" onclick="window.deleteLane2('${lane.id}')" title="Sil" ${surecEditorLanes.length <= 1 ? 'disabled' : ''}>
                  <i data-lucide="trash-2" style="width:11px; height:11px;"></i>
                </button>
              </div>
            `;
          }
          lanesList.appendChild(laneItem);
        }
      });
    } finally {
      isAdjustingLanes = wasAdjusting;
    }

    if (window.lucide) window.lucide.createIcons();
  }

  // Open right properties sidebar panel
  function showPropertiesPanel(cell) {
    const emptyPanel = document.getElementById('editor-properties-empty2');
    const contentPanel = document.getElementById('editor-properties-content2');

    if (!emptyPanel || !contentPanel) return;

    emptyPanel.classList.add('hidden');
    contentPanel.classList.remove('hidden');

    if (cell.isNode()) {
      const data = cell.getData() || {};
      
      document.getElementById('prop-node-id2').value = cell.id;
      document.getElementById('prop-node-type-badge2').textContent = data.type?.toUpperCase() || 'SÜREÇ';
      document.getElementById('prop-node-type-badge2').className = `editor-prop-static-type type-${data.type || 'process'}`;
      
      document.getElementById('prop-node-label2').value = cell.attr('label/text') || '';
      document.getElementById('prop-node-code2').value = data.code || '';
      document.getElementById('prop-node-desc2').value = data.desc || '';
      document.getElementById('prop-node-responsible2').value = data.responsible || '';

      // Hide or show code inputs based on Start/End shapes
      const isStartEnd = data.type === 'start';
      document.getElementById('prop-node-code2').closest('.editor-prop-group').style.display = isStartEnd ? 'none' : 'flex';
      document.getElementById('prop-node-desc2').closest('.editor-prop-group').style.display = isStartEnd ? 'none' : 'flex';
      document.getElementById('prop-node-responsible2').closest('.editor-prop-group').style.display = isStartEnd ? 'none' : 'flex';

      // Set active color dot theme
      const currentTheme = data.color || 'default';
      const colorDots = document.querySelectorAll('#editor-properties-panel2 .color-dot');
      colorDots.forEach(dot => {
        if (dot.getAttribute('data-color') === currentTheme) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
      document.getElementById('prop-node-responsible2').closest('.editor-properties-body').querySelector('.editor-color-picker').closest('.editor-prop-group').style.display = 'flex';
      document.getElementById('prop-btn-delete-node2').querySelector('span').textContent = "Şekli Sil";
    } else if (cell.isEdge()) {
      document.getElementById('prop-node-id2').value = cell.id;
      document.getElementById('prop-node-type-badge2').textContent = "BAĞLANTI";
      document.getElementById('prop-node-type-badge2').className = "editor-prop-static-type type-edge";

      const labels = cell.getLabels();
      const labelText = labels.length > 0 ? labels[0].attrs?.text?.text || '' : '';
      
      document.getElementById('prop-node-label2').value = labelText;
      document.getElementById('prop-node-code2').closest('.editor-prop-group').style.display = 'none';
      document.getElementById('prop-node-desc2').closest('.editor-prop-group').style.display = 'none';
      document.getElementById('prop-node-responsible2').closest('.editor-prop-group').style.display = 'none';
      document.getElementById('prop-node-responsible2').closest('.editor-properties-body').querySelector('.editor-color-picker').closest('.editor-prop-group').style.display = 'none';
      document.getElementById('prop-btn-delete-node2').querySelector('span').textContent = "Bağlantıyı Sil";
    }
  }

  // Hide properties panel
  function hidePropertiesPanel() {
    const emptyPanel = document.getElementById('editor-properties-empty2');
    const contentPanel = document.getElementById('editor-properties-content2');

    if (emptyPanel && contentPanel) {
      emptyPanel.classList.remove('hidden');
      contentPanel.classList.add('hidden');
    }
  }

  // Render mini dashboard overview map
  function updateMinimap() {
    const minimap = document.getElementById('editor-minimap2');
    if (!minimap) return;
    minimap.innerHTML = '';
    
    const totalWidth = 4000;
    const totalHeight = surecEditorLanes.reduce((sum, l) => sum + (l.height || laneHeight), 0);
    
    const mWidth = minimap.clientWidth || 248;
    const mHeight = minimap.clientHeight || 120;
    
    const scaleX = mWidth / totalWidth;
    const scaleY = mHeight / totalHeight;
    
    // Render minimap lanes
    let cumulativeTop = 0;
    surecEditorLanes.forEach((lane) => {
      const laneH = lane.height || laneHeight;
      const laneEl = document.createElement('div');
      laneEl.className = `minimap-lane color-${lane.color || 'blue'}`;
      laneEl.style.position = 'absolute';
      laneEl.style.left = '0';
      laneEl.style.width = '100%';
      laneEl.style.top = (cumulativeTop * scaleY) + 'px';
      laneEl.style.height = (laneH * scaleY) + 'px';
      minimap.appendChild(laneEl);
      cumulativeTop += laneH;
    });
    
    // Render minimap nodes (ignoring swimlanes)
    if (graph) {
      const x6Nodes = graph.getNodes().filter(n => n.shape !== 'swimlane-shape');
      x6Nodes.forEach(node => {
        const pos = node.position();
        const data = node.getData() || {};
        const nodeEl = document.createElement('div');
        nodeEl.className = `minimap-node type-${data.type || 'process'} color-${data.color || 'default'}`;
        nodeEl.style.position = 'absolute';
        nodeEl.style.left = (pos.x * scaleX) + 'px';
        nodeEl.style.top = (pos.y * scaleY) + 'px';
        nodeEl.style.width = (node.size().width * scaleX) + 'px';
        nodeEl.style.height = (node.size().height * scaleY) + 'px';
        minimap.appendChild(nodeEl);
      });
    }
    updateMinimapViewport();
  }

  // Update the minimap viewport overlay rectangle
  function updateMinimapViewport() {
    const minimap = document.getElementById('editor-minimap2');
    const wrapper = document.getElementById('editor-canvas-wrapper2');
    if (!minimap || !wrapper) return;

    const totalWidth = 4000;
    const totalHeight = surecEditorLanes.reduce((sum, l) => sum + (l.height || laneHeight), 0);
    const mWidth = minimap.clientWidth || 248;
    const mHeight = minimap.clientHeight || 120;

    const scaleX = mWidth / totalWidth;
    const scaleY = mHeight / totalHeight;

    let viewportEl = minimap.querySelector('.minimap-viewport');
    if (!viewportEl) {
      viewportEl = document.createElement('div');
      viewportEl.className = 'minimap-viewport';
      viewportEl.style.position = 'absolute';
      minimap.appendChild(viewportEl);
    }

    const vLeft = wrapper.scrollLeft * scaleX;
    const vTop = wrapper.scrollTop * scaleY;
    const vWidth = Math.min(mWidth, wrapper.clientWidth * scaleX);
    const vHeight = Math.min(mHeight, wrapper.clientHeight * scaleY);

    viewportEl.style.left = vLeft + 'px';
    viewportEl.style.top = vTop + 'px';
    viewportEl.style.width = vWidth + 'px';
    viewportEl.style.height = vHeight + 'px';
  }

  // Globally exposed lane adjustment actions
  window.editLaneInline2 = function(laneId) {
    surecEditorEditingLaneId = laneId;
    renderLanes();
    const input = document.getElementById(`lane-edit-input-${laneId}`);
    if (input) {
      input.focus();
      input.select();
      input.onkeydown = function(e) {
        if (e.key === 'Enter') window.saveLaneEdit2(laneId);
        if (e.key === 'Escape') window.cancelLaneEdit2();
      };
    }
  };

  window.cancelLaneEdit2 = function() {
    if (surecEditorEditingLaneId) {
      const lane = surecEditorLanes.find(l => l.id === surecEditorEditingLaneId);
      if (lane && lane.title === "Yeni Kulvar") {
        const idx = surecEditorLanes.findIndex(l => l.id === surecEditorEditingLaneId);
        if (idx !== -1) {
          surecEditorLanes.splice(idx, 1);
          surecEditorLanes.forEach((l, i) => l.order = i);
          resizeCanvasToLaneHeight();
        }
      }
    }
    surecEditorEditingLaneId = null;
    renderLanes();
  };

  window.saveLaneEdit2 = function(laneId) {
    const input = document.getElementById(`lane-edit-input-${laneId}`);
    const heightInput = document.getElementById(`lane-edit-height-${laneId}`);
    if (input) {
      const name = input.value.trim();
      if (name) {
        const oldLanes = JSON.parse(JSON.stringify(surecEditorLanes));
        const lane = surecEditorLanes.find(l => l.id === laneId);
        if (lane) {
          lane.title = name;
          if (heightInput) {
            const h = parseInt(heightInput.value) || 180;
            lane.height = Math.max(100, Math.min(1000, h));
          }
        }
        surecEditorEditingLaneId = null;

        applyLaneLayoutToGraph(oldLanes, surecEditorLanes);
        resizeCanvasToLaneHeight();
        renderLanes();
        saveEditorState(true);
      }
    }
  };

  window.updateLaneColor2 = function(laneId, color) {
    const lane = surecEditorLanes.find(l => l.id === laneId);
    if (lane) {
      lane.color = color;
      renderLanes();
      saveEditorState(true);
    }
  };

  window.deleteLane2 = function(laneId) {
    if (surecEditorLanes.length <= 1) return;
    if (confirm("Bu kulvarı silmek istediğinize emin misiniz? Kulvar içindeki tüm şekiller otomatik olarak diğer kulvarlara eşlenecektir.")) {
      const idx = surecEditorLanes.findIndex(l => l.id === laneId);
      if (idx !== -1) {
        const oldLanes = JSON.parse(JSON.stringify(surecEditorLanes));
        surecEditorLanes.splice(idx, 1);
        surecEditorLanes.forEach((l, i) => l.order = i);

        applyLaneLayoutToGraph(oldLanes, surecEditorLanes);
        resizeCanvasToLaneHeight();
        renderLanes();
        saveEditorState(true);
      }
    }
  };

  window.moveLaneUp2 = function(laneId) {
    const idx = surecEditorLanes.findIndex(l => l.id === laneId);
    if (idx > 0) {
      const oldLanes = JSON.parse(JSON.stringify(surecEditorLanes));
      // Swap elements
      const temp = surecEditorLanes[idx];
      surecEditorLanes[idx] = surecEditorLanes[idx - 1];
      surecEditorLanes[idx - 1] = temp;
      
      // Update order indexes
      surecEditorLanes.forEach((l, i) => l.order = i);

      applyLaneLayoutToGraph(oldLanes, surecEditorLanes);
      resizeCanvasToLaneHeight();
      renderLanes();
      saveEditorState(true);
    }
  };

  window.moveLaneDown2 = function(laneId) {
    const idx = surecEditorLanes.findIndex(l => l.id === laneId);
    if (idx !== -1 && idx < surecEditorLanes.length - 1) {
      const oldLanes = JSON.parse(JSON.stringify(surecEditorLanes));
      // Swap elements
      const temp = surecEditorLanes[idx];
      surecEditorLanes[idx] = surecEditorLanes[idx + 1];
      surecEditorLanes[idx + 1] = temp;
      
      // Update order indexes
      surecEditorLanes.forEach((l, i) => l.order = i);

      applyLaneLayoutToGraph(oldLanes, surecEditorLanes);
      resizeCanvasToLaneHeight();
      renderLanes();
      saveEditorState(true);
    }
  };

  // Expose main initializer to SPA context
  window.initSurecEditoru2 = initSurecEditoru2;
})();
