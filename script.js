/* ========================================================================
       1. BACKGROUND VECTOR PATTERN PARALLAX & TOGGLE
       ======================================================================== */
    const fashionVectorPattern = document.getElementById("fashionVectorPattern");
    const patternToggleBtn = document.getElementById("patternToggleBtn");
    const patternToggleState = document.getElementById("patternToggleState");
    const toastContainer = document.getElementById("toastContainer");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let patternEnabled = !prefersReducedMotion;

    function showToast(msg) {
      if (!toastContainer) return;
      const el = document.createElement("div");
      el.className = "toast-banner";
      el.innerHTML = `<span class="toast-dot"></span><span></span>`; el.lastElementChild.textContent = msg;
      toastContainer.appendChild(el);
      setTimeout(() => el.remove(), 2400);
    }

    function applyPatternState(on) {
      patternEnabled = Boolean(on);
      document.body.classList.toggle("pattern-off", !patternEnabled);
      fashionVectorPattern?.classList.toggle("is-hidden", !patternEnabled);
      patternToggleBtn?.setAttribute("aria-pressed", String(patternEnabled));
      patternToggleBtn?.classList.toggle("is-off", !patternEnabled);
      if (patternToggleState) patternToggleState.textContent = patternEnabled ? "ON" : "OFF";
    }

    applyPatternState(patternEnabled);

    patternToggleBtn?.addEventListener("click", () => {
      applyPatternState(!patternEnabled);
      showToast(patternEnabled ? "Patrón vectorial activado" : "Patrón vectorial oculto");
    });

    if (!prefersReducedMotion) {
      window.addEventListener("pointermove", (e) => {
        if (!patternEnabled || !fashionVectorPattern) return;
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        fashionVectorPattern.style.setProperty("--pat-x", `${(-nx * 30).toFixed(1)}px`);
        fashionVectorPattern.style.setProperty("--pat-y", `${(-ny * 22).toFixed(1)}px`);
        document.body.style.setProperty("--spot-x", `${e.clientX}px`);
        document.body.style.setProperty("--spot-y", `${e.clientY}px`);
      }, { passive: true });

      window.addEventListener("scroll", () => {
        if (!patternEnabled || !fashionVectorPattern) return;
        const sc = Math.max(-90, Math.min(90, window.scrollY * -0.045));
        fashionVectorPattern.style.setProperty("--pat-scroll", `${sc.toFixed(1)}px`);
      }, { passive: true });
    }

    /* Galería editorial: js/circle-editorial.js */

    /* ========================================================================
       3. CATALOG & DOM REFERENCES
       ======================================================================== */
    const garments = [
      { id: "coat", name: "Abrigo clásico", category: "Abrigos", price: "S/ 149.90", image: "assets/catalogo/abrigo_clasico.png" },
      { id: "blazer", name: "Blazer beige", category: "Abrigos", price: "S/ 119.90", image: "assets/catalogo/blazer_beige.png" },
      { id: "cardigan", name: "Cardigan lila", category: "Abrigos", price: "S/ 89.90", image: "assets/catalogo/cardigan_lila.png" },
      { id: "jacket", name: "Chaqueta denim", category: "Abrigos", price: "S/ 99.90", image: "assets/catalogo/chaqueta_denim.png" },
      { id: "jeans", name: "Jeans clásico", category: "Pantalones", price: "S/ 89.90", image: "assets/catalogo/jeans_clasico.png" },
      { id: "trousers", name: "Pantalón sastre", category: "Pantalones", price: "S/ 94.90", image: "assets/catalogo/pantalon_sastre.png" },
      { id: "wide-leg", name: "Pantalón wide leg", category: "Pantalones", price: "S/ 99.90", image: "assets/catalogo/pantalon_wide_leg.png" },
      { id: "skirt", name: "Falda elegante", category: "Faldas", price: "S/ 69.90", image: "assets/catalogo/falda_elegante.png" },
      { id: "skirt-blue", name: "Falda volados sirena", category: "Faldas", price: "S/ 99.90", image: "assets/catalogo/04_falda_azul_marina.png" },
      { id: "sweater", name: "Suéter tejido", category: "Tops", price: "S/ 45.90", image: "assets/catalogo/sueter_tejer.png" },
      { id: "top-white", name: "Top blanco", category: "Tops", price: "S/ 39.90", image: "assets/catalogo/top_blanco.png" },
      { id: "top-contrast", name: "Top contraste", category: "Tops", price: "S/ 42.90", image: "assets/catalogo/top_contraste.png" },
      { id: "top-black", name: "Top negro", category: "Tops", price: "S/ 35.90", image: "assets/catalogo/top_negro.png" },
      { id: "dress-floral", name: "Vestido floral", category: "Vestidos", price: "S/ 79.90", image: "assets/catalogo/vestido_floral.png" },
      { id: "dress-black", name: "Vestido negro", category: "Vestidos", price: "S/ 99.90", image: "assets/catalogo/vestido_negro.png" },
      { id: "dress-red", name: "Vestido rojo", category: "Vestidos", price: "S/ 89.90", image: "assets/catalogo/vestido_rojo.png" },
      { id: "dress-champagne", name: "Vestido satín champán", category: "Vestidos", price: "S/ 129.90", image: "assets/catalogo/01_vestido_champagne.png" },
      { id: "top-bluegray", name: "Top drapeado luna", category: "Tops", price: "S/ 69.90", image: "assets/catalogo/02_top_azul_gris_manga_larga.png" },
      { id: "top-pink", name: "Top halter encaje rosa", category: "Tops", price: "S/ 64.90", image: "assets/catalogo/03_top_halter_rosa.png" },
      { id: "top-asymmetric", name: "Top asimétrico marino", category: "Tops", price: "S/ 59.90", image: "assets/catalogo/05_top_asimetrico_marino.png" }
    ];

    const proposalStorageKey = "vestiia_catalog_proposals_v1";

    function loadCatalogProposals() {
      try {
        const raw = localStorage.getItem(proposalStorageKey);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        return parsed.filter(Boolean).map((item, index) => ({
          id: item.id || `proposal-${Date.now()}-${index}`,
          name: item.name || `Propuesta ${index + 1}`,
          category: "Propuestas",
          price: item.price || "Pedido propuesto",
          image: item.image,
          isProposal: true
        })).filter(item => item.image);
      } catch (error) {
        console.warn("No se pudieron cargar las propuestas del catálogo", error);
        return [];
      }
    }

    function persistCatalogProposals() {
      const proposalItems = garments.filter(item => item.isProposal).map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image
      }));
      try {
        localStorage.setItem(proposalStorageKey, JSON.stringify(proposalItems));
      } catch (error) {
        console.warn("No se pudieron guardar las propuestas del catálogo", error);
      }
    }

    function readFileAsDataURL(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
    }

    loadCatalogProposals().forEach((item) => garments.unshift(item));

    const personInput = document.getElementById("personInput");
    const uploadZone = document.getElementById("uploadZone");
    const garmentInput = document.getElementById("garmentInput");
    const catalogProposalInput = document.getElementById("catalogProposalInput");
    const customGarmentPreview = document.getElementById("customGarmentPreview");
    const customGarmentImage = document.getElementById("customGarmentImage");
    const customGarmentName = document.getElementById("customGarmentName");
    const photoPreviewWrap = document.getElementById("photoPreviewWrap");
    const photoPreview = document.getElementById("photoPreview");
    const photoReadyTag = document.getElementById("photoReadyTag");
    const viewerStage = document.getElementById("viewerStage");
    const viewerPlaceholder = document.getElementById("viewerPlaceholder");
    const photoPanWrap = document.getElementById("photoPanWrap");
    const viewerImage = document.getElementById("viewerImage");
    const tryButton = document.getElementById("tryButton");
    const downloadPngBtn = document.getElementById("downloadPngBtn");
    const statusMessage = document.getElementById("statusMessage");
    const garmentGrid = document.getElementById("garmentGrid");
    const garmentSearch = document.getElementById("garmentSearch");
    const selectedInfo = document.getElementById("selectedInfo");

    const wfStep1 = document.getElementById("wfStep1");
    const wfStep2 = document.getElementById("wfStep2");
    const wfStep3 = document.getElementById("wfStep3");
    const wfLine1 = document.getElementById("wfLine1");
    const wfLine2 = document.getElementById("wfLine2");

    const tabCamera = document.getElementById("tabCamera");
    const tabUpload = document.getElementById("tabUpload");
    const tabModel = document.getElementById("tabModel");
    const cameraModeWrap = document.getElementById("cameraModeWrap");
    const uploadModeWrap = document.getElementById("uploadModeWrap");
    const modelModeWrap = document.getElementById("modelModeWrap");
    const switchToUploadLink = document.getElementById("switchToUploadLink");

    const cameraStartBox = document.getElementById("cameraStartBox");
    const startCameraBtn = document.getElementById("startCameraBtn");
    const cameraStage = document.getElementById("cameraStage");
    const cameraVideo = document.getElementById("cameraVideo");
    const switchCameraBtn = document.getElementById("switchCameraBtn");
    const captureBtn = document.getElementById("captureBtn");
    const timerCaptureBtn = document.getElementById("timerCaptureBtn");
    const countdownBadge = document.getElementById("countdownBadge");
    const captureCanvas = document.getElementById("captureCanvas");
    const retakePhotoBtn = document.getElementById("retakePhotoBtn");

    let personFile = null;
    let personPresetUrl = null;
    let selectedGarment = null;
    let currentLookReady = false;
    let customGarmentObjectUrl = null;
    let mediaStream = null;
    let personRequest = 0, captureTimer = null;
    const personCameraStatus = document.getElementById("personCameraStatus");
    let currentFacingMode = "user";
    let activeSourceMode = "camera";
    let currentCategory = "Todos";
    let searchQuery = "";

    // Light & Zoom/Pan State
    const lightConfigs = {
      estudio: {
        cls: "light-estudio",
        filter: "brightness(1.03) contrast(1.04) saturate(1.04) sepia(0)",
        glow: "radial-gradient(circle at 50% 22%, rgba(255, 255, 255, 0.45), transparent 68%)"
      },
      calida: {
        cls: "light-calida",
        filter: "brightness(1.05) contrast(1.02) saturate(1.18) sepia(0.24)",
        glow: "radial-gradient(circle at 50% 20%, rgba(251, 191, 36, 0.28), transparent 70%)"
      },
      pasarela: {
        cls: "light-pasarela",
        filter: "brightness(1.07) contrast(1.1) saturate(1.15) sepia(0.06)",
        glow: "radial-gradient(circle at 50% 18%, rgba(236, 72, 153, 0.22), transparent 68%)"
      },
      suave: {
        cls: "light-suave",
        filter: "brightness(1.04) contrast(0.94) saturate(0.95) sepia(0.04)",
        glow: "radial-gradient(circle at 50% 25%, rgba(255, 255, 255, 0.55), transparent 75%)"
      }
    };
    let activeLightKey = "estudio";
    let zoomLevel = 1;
    let panX = 0;
    let panY = 0;

    function hasSubject() {
      return Boolean(personFile || personPresetUrl);
    }

    function updateStepper() {
      const okPhoto = hasSubject();
      const okGarment = Boolean(selectedGarment);
      wfStep1.classList.toggle("done", okPhoto);
      wfStep1.classList.toggle("active", !okPhoto);
      wfLine1.classList.toggle("done", okPhoto);

      wfStep2.classList.toggle("done", okGarment);
      wfStep2.classList.toggle("active", okPhoto && !okGarment);
      wfLine2.classList.toggle("done", okPhoto && okGarment);

      wfStep3.classList.toggle("done", currentLookReady);
      wfStep3.classList.toggle("active", okPhoto && okGarment && !currentLookReady);
    }

    function switchSourceMode(mode) {
      activeSourceMode = mode;
      tabCamera.classList.toggle("active", mode === "camera");
      tabUpload.classList.toggle("active", mode === "upload");
      tabModel.classList.toggle("active", mode === "model");

      if (mode !== "camera") {
        stopCamera();
        cameraStage.classList.add("hidden");
        cameraStartBox.classList.remove("hidden");
      }

      cameraModeWrap.classList.add("hidden");
      uploadModeWrap.classList.add("hidden");
      modelModeWrap.classList.add("hidden");

      if (hasSubject()) {
        personFile = null; personPresetUrl = null; personInput.value = "";
        photoPreviewWrap.classList.add("hidden"); resetResult(); updateTryState();
      }
      {
        if (mode === "camera") cameraModeWrap.classList.remove("hidden");
        if (mode === "upload") uploadModeWrap.classList.remove("hidden");
        if (mode === "model") modelModeWrap.classList.remove("hidden");
      }
    }

    tabCamera.addEventListener("click", () => switchSourceMode("camera"));
    tabUpload.addEventListener("click", () => switchSourceMode("upload"));
    tabModel.addEventListener("click", () => switchSourceMode("model"));
    switchToUploadLink.addEventListener("click", () => switchSourceMode("upload"));

    /* ========================================================================
       4. LIGHTING EFFECTS & ZOOM / PAN CONTROLS
       ======================================================================== */
    const zoomSlider = document.getElementById("zoomSlider");
    const zoomLabel = document.getElementById("zoomLabel");

    function applyLightMode(key) {
      const cfg = lightConfigs[key] || lightConfigs.estudio;
      activeLightKey = key;
      Object.values(lightConfigs).forEach((item) => viewerStage.classList.remove(item.cls));
      viewerStage.classList.add(cfg.cls);
      viewerStage.style.setProperty("--light-filter", cfg.filter);
      viewerStage.style.setProperty("--light-glow", cfg.glow);
      document.querySelectorAll(".light-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.light === key);
      });
    }

    document.querySelectorAll(".light-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLightMode(btn.dataset.light);
        showToast(`Tipo de luz: ${btn.textContent}`);
      });
    });

    function setZoomLevel(val) {
      zoomLevel = Math.max(0.75, Math.min(2, Number(val)));
      if (zoomLevel <= 1) {
        panX = 0;
        panY = 0;
      }
      viewerStage.style.setProperty("--photo-zoom", zoomLevel.toFixed(2));
      viewerStage.style.setProperty("--photo-pan-x", `${panX.toFixed(1)}px`);
      viewerStage.style.setProperty("--photo-pan-y", `${panY.toFixed(1)}px`);
      zoomSlider.value = Math.round(zoomLevel * 100);
      zoomLabel.textContent = `${Math.round(zoomLevel * 100)}%`;
    }

    zoomSlider.addEventListener("input", (e) => setZoomLevel(Number(e.target.value) / 100));
    document.getElementById("zoomInBtn").addEventListener("click", () => setZoomLevel(zoomLevel + 0.15));
    document.getElementById("zoomOutBtn").addEventListener("click", () => setZoomLevel(zoomLevel - 0.15));
    document.getElementById("zoomResetBtn").addEventListener("click", () => {
      panX = 0;
      panY = 0;
      setZoomLevel(1);
    });

    viewerStage.addEventListener("wheel", (e) => {
      if (photoPanWrap.classList.contains("hidden")) return;
      e.preventDefault();
      setZoomLevel(zoomLevel + (e.deltaY < 0 ? 0.1 : -0.1));
    }, { passive: false });

    let draggingPan = false;
    let startX = 0;
    let startY = 0;
    let originX = 0;
    let originY = 0;

    viewerStage.addEventListener("pointerdown", (e) => {
      if (photoPanWrap.classList.contains("hidden")) return;
      draggingPan = true;
      startX = e.clientX;
      startY = e.clientY;
      originX = panX;
      originY = panY;
      viewerStage.classList.add("is-panning");
      viewerStage.setPointerCapture(e.pointerId);
    });

    viewerStage.addEventListener("pointermove", (e) => {
      if (!draggingPan) return;
      const maxPan = Math.max(0, (zoomLevel - 1) * 160 + 40);
      panX = Math.max(-maxPan, Math.min(maxPan, originX + (e.clientX - startX)));
      panY = Math.max(-maxPan, Math.min(maxPan, originY + (e.clientY - startY)));
      viewerStage.style.setProperty("--photo-pan-x", `${panX.toFixed(1)}px`);
      viewerStage.style.setProperty("--photo-pan-y", `${panY.toFixed(1)}px`);
    });

    ["pointerup", "pointercancel"].forEach((ev) => {
      viewerStage.addEventListener(ev, () => {
        draggingPan = false;
        viewerStage.classList.remove("is-panning");
      });
    });

    /* ========================================================================
       5. PHOTO SOURCE HANDLING, TRY-ON & PNG DOWNLOAD
       ======================================================================== */
    function loadImageToViewer(src) {
      viewerStage.classList.remove("vst-look-ready");
      viewerImage.src = src;
      photoPanWrap.classList.remove("hidden");
      viewerPlaceholder.classList.add("hidden");
      downloadPngBtn.disabled = false;
      panX = 0;
      panY = 0;
      setZoomLevel(1);
    }

    function setPhotoFromFile(file) {
      if (!file) return;
      if (!file.type.startsWith("image/")) {
        statusMessage.textContent = "Selecciona un archivo de imagen válido.";
        return;
      }
      if (file.size > 8 * 1024 * 1024) {
        statusMessage.textContent = "La imagen supera el límite de 8 MB.";
        return;
      }
      personFile = file;
      personPresetUrl = null;
      currentLookReady = false;
      stopCamera();
      const url = URL.createObjectURL(file);
      photoPreview.src = url;
      photoReadyTag.textContent = "Foto lista ✓";
      resetResult();
      cameraModeWrap.classList.add("hidden");
      uploadModeWrap.classList.add("hidden");
      modelModeWrap.classList.add("hidden");
      photoPreviewWrap.classList.remove("hidden");
      statusMessage.textContent = "Foto cargada. Elige o fotografía una prenda.";
      updateTryState();
    }

    document.querySelectorAll(".preset-model-card").forEach((card) => {
      card.addEventListener("click", () => {
        const src = card.dataset.modelSrc;
        const name = card.dataset.modelName || "Modelo";
        personFile = null;
        personPresetUrl = src;
        currentLookReady = false;
        stopCamera();
        photoPreview.src = src;
        photoReadyTag.textContent = `${name} ✓`;
        resetResult();
        cameraModeWrap.classList.add("hidden");
        uploadModeWrap.classList.add("hidden");
        modelModeWrap.classList.add("hidden");
        photoPreviewWrap.classList.remove("hidden");
        statusMessage.textContent = `${name} seleccionada. Elige una prenda y genera tu look.`;
        updateTryState();
      });
    });

    personInput.addEventListener("change", (e) => setPhotoFromFile(e.target.files[0]));
    uploadZone.addEventListener("dragover", (e) => { e.preventDefault(); uploadZone.classList.add("dragging"); });
    uploadZone.addEventListener("dragleave", () => uploadZone.classList.remove("dragging"));
    uploadZone.addEventListener("drop", (e) => {
      e.preventDefault();
      uploadZone.classList.remove("dragging");
      setPhotoFromFile(e.dataTransfer.files[0]);
    });

    function cameraError(err) {
      if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) return "Abre ModIA desde http://localhost:3000 o HTTPS para usar la cámara.";
      return ({NotAllowedError:"Permiso denegado. En Chrome, abre el icono junto a la dirección y permite Cámara. Revisa también la privacidad de Windows.",NotFoundError:"No se detectó una cámara. Conecta o habilita tu cámara web.",NotReadableError:"La cámara está ocupada o bloqueada. Cierra otras aplicaciones que la usen.",OverconstrainedError:"No se encontró una cámara compatible.",AbortError:"La cámara se interrumpió. Intenta nuevamente."})[err.name] || err.message || "No se pudo activar la cámara.";
    }
    async function openCameraStream(facingMode) {
      if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) throw new Error("Se necesita localhost o HTTPS.");
      try { return await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:facingMode},width:{ideal:1280},height:{ideal:960}}}); }
      catch(e){ if(e.name!=="OverconstrainedError") throw e; return navigator.mediaDevices.getUserMedia({audio:false,video:true}); }
    }
    async function playCamera(video,stream){
      video.srcObject=stream; video.muted=true; video.playsInline=true;
      await video.play();
      if(!video.videoWidth || !video.videoHeight) await new Promise((resolve,reject)=>{
        const timer=setTimeout(()=>{video.removeEventListener("loadeddata",ready);reject(new Error("No llegó imagen de la cámara. Vuelve a activarla."));},8000);
        function ready(){if(video.videoWidth&&video.videoHeight){clearTimeout(timer);video.removeEventListener("loadeddata",ready);resolve();}}
        video.addEventListener("loadeddata",ready);ready();
      });
    }
    function snapshotFile(video,name){
      return new Promise((resolve,reject)=>{
        if(!video.videoWidth || !video.videoHeight || video.readyState<2) return reject(new Error("La cámara aún no tiene imagen. Intenta nuevamente."));
        const c=document.createElement("canvas"), ratio=Math.min(1,1600/Math.max(video.videoWidth,video.videoHeight));
        c.width=Math.round(video.videoWidth*ratio);c.height=Math.round(video.videoHeight*ratio);
        c.getContext("2d").drawImage(video,0,0,c.width,c.height);
        c.toBlob(b=>b?resolve(new File([b],name,{type:"image/jpeg"})):reject(new Error("No se pudo capturar la fotografía.")),"image/jpeg",.9);
      });
    }
    async function startCamera(facingMode = "user") {
      stopGarmentCamera(); stopCamera();
      const request=++personRequest;
      cameraModeWrap.classList.remove("hidden"); cameraStage.classList.add("hidden"); cameraStartBox.classList.remove("hidden");
      startCameraBtn.disabled=true; startCameraBtn.textContent="Iniciando cámara...";
      personCameraStatus.textContent="Permite el acceso a la cámara en Chrome.";
      try {
        const stream=await openCameraStream(facingMode);
        if(request!==personRequest){stream.getTracks().forEach(t=>t.stop());return;}
        mediaStream=stream;
        cameraStartBox.classList.add("hidden");cameraStage.classList.remove("hidden");
        captureBtn.disabled=true;timerCaptureBtn.disabled=true;
        await playCamera(cameraVideo,stream);
        if(request!==personRequest)return;
        currentFacingMode=facingMode;
        cameraStage.classList.toggle("mirror",stream.getVideoTracks()[0]?.getSettings().facingMode!=="environment" && facingMode==="user");
        captureBtn.disabled=false;timerCaptureBtn.disabled=false;
        personCameraStatus.textContent="Cámara activa. Encuadra tu cuerpo completo y pulsa el botón circular.";
        statusMessage.classList.remove("error"); statusMessage.textContent="Cámara activa. Encuadra tu cuerpo completo.";
        stream.getVideoTracks()[0]?.addEventListener("ended",()=>{if(request===personRequest){stopCamera();personCameraStatus.textContent="La cámara se desconectó. Vuelve a activarla.";}});
      } catch(err){if(request===personRequest){stopCamera();personCameraStatus.textContent=cameraError(err);statusMessage.textContent=cameraError(err);}}
      finally{if(request===personRequest){startCameraBtn.disabled=false;startCameraBtn.textContent="Activar cámara";}}
    }
    function stopCamera(){
      personRequest++;if(captureTimer){clearInterval(captureTimer);captureTimer=null;}
      countdownBadge.classList.add("hidden");captureBtn.disabled=false;timerCaptureBtn.disabled=false;
      if(mediaStream){mediaStream.getTracks().forEach(t=>t.stop());mediaStream=null;}
      cameraVideo.srcObject=null;cameraStage.classList.add("hidden");cameraStartBox.classList.remove("hidden");
      startCameraBtn.disabled=false;startCameraBtn.textContent="Activar cámara";
    }
    async function takeSnapshot(){
      const request=personRequest;
      try{const file=await snapshotFile(cameraVideo,"modia-foto.jpg");if(request!==personRequest)return;setPhotoFromFile(file);document.dispatchEvent(new CustomEvent("modia:capture",{detail:"person"}));photoReadyTag.textContent="Foto capturada ✓";personCameraStatus.textContent="Foto capturada correctamente.";}
      catch(e){if(request===personRequest)personCameraStatus.textContent=e.message;}
    }
    startCameraBtn.addEventListener("click",()=>startCamera("user"));
    switchCameraBtn.addEventListener("click",()=>startCamera(currentFacingMode==="user"?"environment":"user"));
    document.getElementById("personCamCancel").addEventListener("click",()=>{stopCamera();personCameraStatus.textContent="Cámara desactivada.";});
    captureBtn.addEventListener("click",takeSnapshot);
    timerCaptureBtn.addEventListener("click",()=>{
      if(!mediaStream||captureTimer)return;let sec=3;countdownBadge.textContent=sec;countdownBadge.classList.remove("hidden");timerCaptureBtn.disabled=true;captureBtn.disabled=true;
      captureTimer=setInterval(()=>{sec--;if(sec>0){countdownBadge.textContent=sec;return;}clearInterval(captureTimer);captureTimer=null;countdownBadge.classList.add("hidden");timerCaptureBtn.disabled=false;captureBtn.disabled=false;takeSnapshot();},1000);
    });
    window.addEventListener("pagehide",stopCamera);

    retakePhotoBtn.addEventListener("click", () => {
      personFile = null;
      personPresetUrl = null;
      currentLookReady = false;
      personInput.value = "";
      resetResult();
      photoPanWrap.classList.add("hidden");
      viewerPlaceholder.classList.remove("hidden");
      downloadPngBtn.disabled = true;
      photoPreviewWrap.classList.add("hidden");
      updateTryState();
      if (activeSourceMode === "camera") {
        cameraModeWrap.classList.remove("hidden");
        startCamera(currentFacingMode);
      } else if (activeSourceMode === "upload") {
        uploadModeWrap.classList.remove("hidden");
      } else {
        modelModeWrap.classList.remove("hidden");
      }
    });

    function updateTryState() {
      tryButton.disabled = generatingLook || perspectiveBusy || !(hasSubject() && selectedGarment);
      updateStepper();
      window.modiaAtelierSync?.();
      document.getElementById("clearCatalogSelection").disabled = !selectedGarment;
      refreshPerspectives();
    }

    // Configure a server-side virtual try-on endpoint returning an image blob.
    const TRY_ON_ENDPOINT = "/api/try-on";
    let generatingLook = false;
    const asData = file => new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>reject(new Error("No se pudo leer la imagen"));r.readAsDataURL(file);});
    let resultRevision = 0;
    // Las tres imágenes se conservan sólo en memoria para evitar peticiones repetidas.
    const perspectiveButtons = [...document.querySelectorAll('[data-perspective]')];
    const perspectiveTitle = document.getElementById('perspectiveTitle');
    const perspectiveStatus = document.getElementById('perspectiveStatus');
    const allViewsButton = document.getElementById('generateAllViews');
    const angleNames = {front:'Frontal',side:'Lateral',back:'Posterior'};
    let perspectiveImages = {}, activePerspective = 'front', perspectiveBusy = false, pendingAngle = null;
    function refreshPerspectives(){
      const base=Boolean(perspectiveImages.front);
      document.getElementById('perspectiveCount').textContent=Object.keys(perspectiveImages).length+' / 3';
      for(const button of perspectiveButtons){
        const angle=button.dataset.perspective, entry=perspectiveImages[angle], img=button.querySelector('img'), svg=button.querySelector('svg');
        button.disabled=!base || generatingLook || (!entry&&perspectiveBusy);
        button.setAttribute('aria-pressed',String(angle===activePerspective));
        img.hidden=!entry;svg.toggleAttribute('hidden',!!entry);
        if(entry){if(img.getAttribute('src')!==entry.url)img.src=entry.url;}else img.removeAttribute('src');
        button.dataset.state=entry?(angle===activePerspective?'active':'ready'):(pendingAngle===angle?'loading':'idle');button.setAttribute('aria-busy',String(pendingAngle===angle));button.querySelector('small').textContent=entry?(angle===activePerspective?'Vista activa':'Vista lista'):pendingAngle===angle?'Generando…':angle==='front'?'Vista base':'Generar · 1 crédito';
      }
      allViewsButton.disabled=!base||generatingLook||perspectiveBusy||!!(perspectiveImages.side&&perspectiveImages.back);
      allViewsButton.textContent=perspectiveImages.side&&perspectiveImages.back?'Tres vistas listas ✓':perspectiveBusy?'Generando perspectivas…':!perspectiveImages.side&&!perspectiveImages.back?'Generar 2 vistas HD · 2 créditos ↗':'Generar vista restante HD · 1 crédito ↗';
    }
    function clearPerspectives(){
      for(const entry of Object.values(perspectiveImages))URL.revokeObjectURL(entry.url);
      perspectiveImages={};activePerspective='front';pendingAngle=null;
      perspectiveTitle.textContent='Vista previa del look';
      perspectiveStatus.textContent='Usa una fotografía frontal para la vista base. Genera el look para habilitar las otras perspectivas.';
      refreshPerspectives();
    }
    function showPerspective(angle){
      const entry=perspectiveImages[angle];if(!entry)return;
      activePerspective=angle;loadImageToViewer(entry.url);
      viewerImage.alt='Look · perspectiva '+angleNames[angle].toLowerCase();
      viewerStage.classList.add('has-result');
      viewerStage.classList.remove('perspective-reveal');void viewerStage.offsetWidth;viewerStage.classList.add('perspective-reveal');
      perspectiveTitle.textContent=angle==='front'?'Frontal · vista base':angleNames[angle]+' · IA fotorrealista';
      document.getElementById('mxCompare').disabled=angle!=='front';
      refreshPerspectives();
    }
    async function generatePerspectives(angles){
      if(perspectiveBusy||generatingLook||!perspectiveImages.front)return;
      if(!document.getElementById('aiConsent').checked){perspectiveStatus.textContent='Autoriza el procesamiento de tus imágenes para generar otras vistas.';return;}
      const revision=resultRevision, base=perspectiveImages.front.blob;
      perspectiveBusy=true;updateTryState();
      try{
        const source=await asData(base);
        for(const angle of angles){
          if(revision!==resultRevision)break;
          if(perspectiveImages[angle])continue;
          if(!document.getElementById('aiConsent').checked){perspectiveStatus.textContent='Generación detenida: autorización retirada.';break;}
          pendingAngle=angle;perspectiveStatus.textContent='Generando vista '+angleNames[angle].toLowerCase()+' fotorrealista… Puedes seguir viendo la vista base.';refreshPerspectives();
          try{
            const response=await fetch('/api/perspective',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({image:source,angle}),signal:AbortSignal.timeout(190000)});
            if(!response.ok){const err=await response.json().catch(()=>({}));throw new Error(err.error||'Servicio no disponible');}
            const blob=await response.blob();if(blob.type!=='image/png')throw new Error('FASHN no devolvió un PNG.');
            if(revision!==resultRevision)break;
            perspectiveImages[angle]={blob,url:URL.createObjectURL(blob)};
            showPerspective(angle);
            perspectiveStatus.textContent='Vista '+angleNames[angle].toLowerCase()+' lista en HD. Selecciona cualquier perspectiva para inspeccionarla.';
          }catch(error){if(revision===resultRevision)perspectiveStatus.textContent='No se pudo generar la vista '+angleNames[angle].toLowerCase()+': '+(error.message||'intenta de nuevo')+'. Se conserva tu resultado anterior.';break;}
        }
        if(revision===resultRevision&&perspectiveImages.side&&perspectiveImages.back)perspectiveStatus.textContent='Tus tres perspectivas fotorrealistas están listas. Elige una para verla con zoom o descargarla.';
      }catch(error){if(revision===resultRevision)perspectiveStatus.textContent=error.message||'No se pudo preparar la imagen.';}
      finally{pendingAngle=null;perspectiveBusy=false;updateTryState();}
    }
    for(const b of perspectiveButtons)b.addEventListener('click',()=>{const angle=b.dataset.perspective;if(perspectiveImages[angle])showPerspective(angle);else if(angle!=='front')generatePerspectives([angle]);});
    allViewsButton.addEventListener('click',()=>generatePerspectives(['side','back']));
    function resetResult() {
      resultRevision++;
      if(currentLookReady)statusMessage.textContent="Selección actualizada. Genera un nuevo look para ver sus perspectivas.";
      clearPerspectives();
      currentLookReady = false;
      document.dispatchEvent(new Event("modia:reset"));
      viewerImage.removeAttribute("src");
      photoPanWrap.classList.add("hidden");
      viewerPlaceholder.classList.remove("hidden");
      viewerStage.classList.remove("has-result", "vst-look-ready");
      downloadPngBtn.disabled = true;
    }
    tryButton.addEventListener("click", async () => {
      if (generatingLook || perspectiveBusy || !hasSubject() || !selectedGarment) return;
      if (!TRY_ON_ENDPOINT) {
        statusMessage.textContent = "El probador está listo, pero falta conectar el servicio de IA para generar el look real.";
        return;
      }
      if (selectedGarment.category === "Accesorios") {statusMessage.textContent="Este modelo admite ropa; elige una prenda, no un accesorio.";return;}
      if (location.protocol === "file:") {statusMessage.textContent="Abre ModIA mediante INICIAR_MODIA.bat, no directamente desde index.html.";return;}
      if (!document.getElementById("aiConsent").checked) {statusMessage.textContent="Autoriza el procesamiento de las fotos para continuar.";return;}
      generatingLook = true;
      resetResult();
      document.dispatchEvent(new Event("modia:generating"));
      const revision = resultRevision;
      tryButton.disabled = true;
      statusMessage.textContent = "Generando tu look…";
      try {
        const category = ({Vestidos:"one-pieces",Tops:"tops",Abrigos:"tops",Pantalones:"bottoms",Faldas:"bottoms"})[selectedGarment.category] || "auto";
        const garment = selectedGarment;
        const subjectFile=personFile, subjectUrl=personPresetUrl;
        const data = {model_image:subjectFile ? await asData(subjectFile) : subjectUrl, garment_image:garment.file ? await asData(garment.file) : garment.image.startsWith("assets/") ? await asData(await fetch(garment.image).then(r=>{if(!r.ok) throw new Error("No se pudo cargar la prenda del catálogo");return r.blob();})) : garment.image, category};
        if (revision !== resultRevision) return;
        document.dispatchEvent(new Event("modia:submitted"));
        const response = await fetch(TRY_ON_ENDPOINT, {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data),signal:AbortSignal.timeout(190000)});
        if (!response.ok) {const err=await response.json().catch(()=>({}));throw new Error(err.error || "Servicio no disponible");}
        const blob = await response.blob();
        if (!blob.type.startsWith("image/")) throw new Error("Respuesta no válida");
        if (revision !== resultRevision) return;
        document.dispatchEvent(new Event("modia:receiving"));
        perspectiveImages.front={blob,url:URL.createObjectURL(blob)};
        showPerspective("front");
        currentLookReady = true;
        document.dispatchEvent(new Event("modia:lookready"));
        viewerStage.classList.add("has-result");
        statusMessage.textContent = "Look listo. Puedes generar las vistas lateral y posterior con IA fotorrealista.";
        perspectiveStatus.textContent="Vista frontal lista. Pulsa una perspectiva adicional o genera las dos en calidad HD.";
      } catch (error) {if(revision === resultRevision) {statusMessage.textContent = error.message || "No se pudo generar el look. Intenta nuevamente.";document.dispatchEvent(new Event("modia:lookerror"));}}
      finally { generatingLook = false; updateTryState(); document.dispatchEvent(new Event("modia:finished")); }
    });

    /* Exporta la perspectiva seleccionada en PNG original, sin recortar por el zoom. */
    downloadPngBtn.addEventListener('click',()=>{
      const entry=perspectiveImages[activePerspective];if(!entry)return;
      const link=document.createElement('a');link.href=entry.url;link.download='modia-'+angleNames[activePerspective].toLowerCase()+'.png';
      document.body.appendChild(link);link.click();link.remove();showToast('Perspectiva descargada en PNG');
    });

    /* ========================================================================
       6. GARMENT FILTER, SEARCH, CUSTOM UPLOAD & MOBILE MENU
       ======================================================================== */
    let catalogEvents;
    function renderGarments(category = currentCategory) {
      window.modiaAtelierRender?.();
      catalogEvents?.abort(); catalogEvents=new AbortController(); const catalogSignal=catalogEvents.signal;
      currentCategory = category;
      garmentGrid.innerHTML = "";
      const q = searchQuery.trim().toLowerCase();
      const list = garments.filter((item) => {
        const matchCat = category === "Todos" || item.category === category;
        const matchText = !q || item.name.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
        return matchCat && matchText;
      });

      if (!list.length) {
        garmentGrid.classList.remove("is-marquee");
        const empty = document.createElement("p"); empty.className="status-bar"; empty.textContent=`No hay prendas para «${searchQuery}».`; garmentGrid.append(empty);
        return;
      }

      garmentGrid.classList.add("is-marquee");
      const track = document.createElement("div");
      track.className = "catalog-marquee-track";
      const makeTile = (item, index, duplicate = false) => {
        const tile = document.createElement("div");
        tile.className = `catalog-tile has-garment-hanger ${item.isProposal ? "is-proposal" : ""}`;
        tile.style.animationDelay = `${Math.min(index * 65, 780)}ms`;
        const card = document.createElement("button");
        card.type = "button";
        card.dataset.itemId = String(item.id);
        card.className = `garment-card ${selectedGarment?.id === item.id ? "selected" : ""}`;
        card.innerHTML = `
          <img alt="" loading="lazy" referrerpolicy="no-referrer" />
          ${selectedGarment?.id === item.id ? '<span class="selected-check">✓</span>' : ""}
          <span class="garment-name"></span><small></small>`;
        const productPhoto = card.querySelector("img");
        productPhoto.src=item.image; productPhoto.alt=item.name; card.querySelector(".garment-name").textContent=item.name; card.querySelector("small").textContent=item.price;
        productPhoto.addEventListener("error", () => {
          productPhoto.style.opacity = "0.25";
          productPhoto.alt = `${item.name} — imagen no disponible`;
          console.warn(`No se pudo cargar la imagen local: ${item.image}`);
        });
        card.setAttribute("aria-pressed", String(selectedGarment?.id === item.id));
        card.addEventListener("click", () => selectCatalogItem(item));
        if (duplicate) {
          card.setAttribute("aria-hidden", "true");
          card.tabIndex = -1;
        }
        if (item.isProposal && !duplicate) {
          const proposalTag = document.createElement("span");
          proposalTag.className = "proposal-tag";
          proposalTag.textContent = "Propuesta";
          tile.appendChild(proposalTag);
        }
        const zoom = document.createElement("button");
        zoom.type = "button";
        zoom.className = "catalog-zoom";
        zoom.setAttribute("aria-label", `Ampliar ${item.name}`);
        zoom.innerHTML = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10" cy="10" r="6"/><path d="m15 15 5 5M7 10h6M10 7v6"/></svg> Ampliar';
        zoom.addEventListener("click", (e) => { e.stopPropagation(); openGarmentLightbox(item, productPhoto.currentSrc || productPhoto.src); });
        if (duplicate) { zoom.tabIndex = -1; zoom.setAttribute("aria-hidden", "true"); }
        tile.append(card, zoom);
        window.modiaDecorateTile?.(tile, item, duplicate);
        return tile;
      };

      const firstGroup = document.createElement("div");
      firstGroup.className = "catalog-marquee-group";
      firstGroup.setAttribute("role", "list");
      list.forEach((item, index) => firstGroup.appendChild(makeTile(item, index)));
      track.appendChild(firstGroup);

      // A second identical group makes the continuous rightward movement seamless.
      const secondGroup = document.createElement("div");
      secondGroup.className = "catalog-marquee-group catalog-marquee-group--clone";
      secondGroup.setAttribute("aria-hidden", "true");
      list.forEach((item, index) => secondGroup.appendChild(makeTile(item, index, true)));
      track.appendChild(secondGroup);
      garmentGrid.appendChild(track);

      // El cursor controla la dirección: lado izquierdo = avanza a la derecha;
      // lado derecho = avanza a la izquierda; centro = se detiene.
      // El desplazamiento se calcula con el ancho de un grupo para mantener el loop perfecto.
      let cursorRatio = 0.5;
      let cursorInside = false;
      let trackOffset = 0;
      let previousFrame = 0;
      let loopWidth = 0;
      const measureLoop = () => {
        loopWidth = firstGroup.getBoundingClientRect().width;
        if (loopWidth > 0) {
          trackOffset = -loopWidth;
          track.style.transform = `translate3d(${trackOffset}px,0,0)`;
        }
      };
      const updateCursor = (event) => {
        const bounds = garmentGrid.getBoundingClientRect();
        cursorRatio = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
        cursorInside = true;
      };
      garmentGrid.addEventListener("pointermove", updateCursor, { passive: true, signal: catalogSignal });
      garmentGrid.addEventListener("pointerleave", () => {
        cursorInside = false;
        cursorRatio = 0.5;
      }, { passive: true, signal: catalogSignal });

      // Permite arrastrar el carrusel con el dedo o con el botón izquierdo del ratón.
      let dragX = null;
      garmentGrid.addEventListener("pointerdown", (event) => {
        if (event.target.closest("button")) return;
        dragX = event.clientX;
        garmentGrid.setPointerCapture?.(event.pointerId);
      }, {signal:catalogSignal});
      garmentGrid.addEventListener("pointerup", () => { dragX = null; }, {signal:catalogSignal});
      garmentGrid.addEventListener("pointercancel", () => { dragX = null; }, {signal:catalogSignal});
      garmentGrid.addEventListener("pointermove", (event) => {
        if (dragX === null || !loopWidth) return;
        const delta = event.clientX - dragX;
        dragX = event.clientX;
        trackOffset = Math.max(-loopWidth, Math.min(0, trackOffset + delta));
        track.style.transform = `translate3d(${trackOffset}px,0,0)`;
      }, {signal:catalogSignal});

      const moveWithCursor = (timestamp) => {
        if (!garmentGrid.isConnected || !track.isConnected) return;
        if (!loopWidth) measureLoop();
        if (previousFrame) {
          const elapsed = Math.min(32, timestamp - previousFrame);
          let speed = 0;
          if (cursorInside && dragX === null && !garmentGrid.matches(":focus-within") && !garmentGrid.querySelector(".mx-tag:hover, .catalog-zoom:hover")) {
            if (cursorRatio < 0.46) {
              speed = ((0.46 - cursorRatio) / 0.46) * 330;
            } else if (cursorRatio > 0.54) {
              speed = -((cursorRatio - 0.54) / 0.46) * 330;
            }
          }
          trackOffset += speed * (elapsed / 1000);
          if (loopWidth > 0) {
            while (trackOffset > 0) trackOffset -= loopWidth;
            while (trackOffset < -loopWidth) trackOffset += loopWidth;
          }
          track.style.transform = `translate3d(${trackOffset}px,0,0)`;
        }
        previousFrame = timestamp;
        requestAnimationFrame(moveWithCursor);
      };
      requestAnimationFrame(moveWithCursor);
      window.addEventListener("resize", measureLoop, { passive: true, signal: catalogSignal });
      requestAnimationFrame(measureLoop);
    }
    function selectCatalogItem(item) {
      if (selectedGarment?.id === item.id) { document.getElementById("removeCustomGarment").click(); return; }
      if (customGarmentObjectUrl) { URL.revokeObjectURL(customGarmentObjectUrl); customGarmentObjectUrl = null; garmentInput.value = ""; }
      selectedGarment = item;
      document.dispatchEvent(new CustomEvent("modia:garmentpicked",{detail:item}));
      garmentCatalogMode();
      showGarmentPreview();
      selectedInfo.textContent = `${item.name} · ${item.price}`;
      syncCatalogSelection();
      updateTryState();
    }
    function syncCatalogSelection() {
      garmentGrid.querySelectorAll(".garment-card").forEach(card => {
        const active = card.dataset.itemId === String(selectedGarment?.id);
        card.classList.toggle("selected", active);
        card.setAttribute("aria-pressed", String(active));
        card.querySelector(".selected-check")?.remove();
        if (active) card.insertAdjacentHTML("beforeend", '<span class="selected-check">✓</span>');
      });
    }
    const garmentLightbox = document.getElementById("garmentLightbox");
    let lightboxItem = null;
    function openGarmentLightbox(item, src) {
      lightboxItem = item;
      document.getElementById("garmentLightboxTitle").textContent = item.name;
      document.getElementById("garmentLightboxPrice").textContent = item.price;
      const img = document.getElementById("garmentLightboxImage");
      img.alt = item.name; img.src = src;
      document.getElementById("lightboxSelect").textContent = selectedGarment?.id === item.id ? "Quitar selección" : "Seleccionar prenda";
      window.modiaLabel?.(item);
      garmentLightbox.showModal();
    }
    document.getElementById("closeGarmentLightbox").onclick = () => garmentLightbox.close();
    garmentLightbox.addEventListener("click", e => { if(e.target === garmentLightbox) { const r=garmentLightbox.getBoundingClientRect(); if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) garmentLightbox.close(); } });
    document.getElementById("lightboxSelect").onclick = () => { garmentLightbox.close(); if(lightboxItem) selectCatalogItem(lightboxItem); };
    document.getElementById("clearCatalogSelection").onclick = () => document.getElementById("removeCustomGarment").click();
    catalogProposalInput?.addEventListener("change", async (event) => {
      const files = [...(event.target.files || [])].filter((file) => file.type.startsWith("image/"));
      if (!files.length) return;
      const created = [];
      for (const file of files) {
        const dataUrl = await readFileAsDataURL(file);
        created.push({
          id: `proposal-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          name: file.name.replace(/\.[^.]+$/, ""),
          category: "Propuestas",
          price: "Pedido propuesto",
          image: dataUrl,
          isProposal: true
        });
      }
      garments.unshift(...created);
      persistCatalogProposals();
      renderGarments(currentCategory);
      showToast(created.length === 1 ? "1 propuesta añadida al catálogo" : `${created.length} propuestas añadidas al catálogo`);
      event.target.value = "";
    });
    renderGarments();

    garmentSearch.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderGarments(currentCategory);
    });

    document.getElementById("categoryTabs").addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-chip");
      if (!btn) return;
      document.querySelectorAll(".filter-chip").forEach((el) => el.classList.remove("active"));
      btn.classList.add("active");
      renderGarments(btn.dataset.category);
    });

    function setCustomGarment(file) {
      if (!file || !file.type.startsWith("image/")) return;
      if (customGarmentObjectUrl) URL.revokeObjectURL(customGarmentObjectUrl);
      customGarmentObjectUrl = URL.createObjectURL(file);
      selectedGarment = {
        id: "custom-garment",
        name: file.name,
        category: "Personalizada",
        price: "Prenda propia",
        file,
        image: customGarmentObjectUrl
      };
      customGarmentImage.src = customGarmentObjectUrl;
      customGarmentName.textContent = file.name;
      customGarmentPreview.classList.remove("hidden");
      syncCatalogSelection();
      selectedInfo.textContent = `Prenda propia: ${file.name}`;
      showGarmentPreview();
      updateTryState();
    }

    const garmentDrop = document.getElementById("garmentDrop");
    const garmentCamStart = document.getElementById("garmentCamStart");
    const garmentCamStage = document.getElementById("garmentCamStage");
    const garmentVideo = document.getElementById("garmentVideo");
    const garmentStatus = document.getElementById("garmentStatus");
    let garmentStream = null, garmentRequest = 0;
    const garmentOpen=document.getElementById("garmentCamOpen"), garmentSnap=document.getElementById("garmentSnap");
    function stopGarmentCamera(){garmentRequest++;if(garmentStream){garmentStream.getTracks().forEach(t=>t.stop());garmentStream=null;}garmentVideo.srcObject=null;garmentCamStage.classList.add("hidden");garmentOpen.disabled=false;garmentOpen.textContent="Activar cámara";garmentSnap.disabled=false;if(document.getElementById("garmentCameraTab").classList.contains("active")&&customGarmentPreview.classList.contains("hidden"))garmentCamStart.classList.remove("hidden");}
    let garmentSourceMode="catalog";
    function setGarmentTab(mode){garmentSourceMode=mode;for(const [id,key] of [["garmentCollectionTab","catalog"],["garmentUploadTab","upload"],["garmentCameraTab","camera"]]){const b=document.getElementById(id);b.classList.toggle("active",key===mode);b.setAttribute("aria-pressed",String(key===mode));}document.getElementById("atelierCollection").classList.toggle("hidden",mode!=="catalog");document.getElementById("garmentStageShell").classList.toggle("hidden",mode==="catalog");}
    function garmentCatalogMode(){stopGarmentCamera();setGarmentTab("catalog");customGarmentPreview.classList.add("hidden");garmentStatus.textContent=selectedGarment?"Prenda lista ✓":"";}
    function garmentMode(camera){stopGarmentCamera();setGarmentTab(camera?"camera":"upload");customGarmentPreview.classList.add("hidden");garmentDrop.classList.toggle("hidden",camera);garmentCamStart.classList.toggle("hidden",!camera);garmentStatus.textContent="";}
    document.getElementById("garmentCollectionTab").onclick=garmentCatalogMode;
    function showGarmentPreview(){stopGarmentCamera();if(selectedGarment.id==="custom-garment" && garmentSourceMode==="catalog")setGarmentTab("upload");garmentDrop.classList.add("hidden");garmentCamStart.classList.add("hidden");customGarmentPreview.classList.toggle("hidden",garmentSourceMode==="catalog");customGarmentImage.src=selectedGarment.image;customGarmentName.textContent=selectedGarment.name;garmentStatus.textContent="Prenda lista ✓";resetResult();}
    document.getElementById("garmentUploadTab").onclick=()=>garmentMode(false);
    document.getElementById("garmentCameraTab").onclick=()=>garmentMode(true);
    garmentOpen.onclick=async()=>{stopCamera();stopGarmentCamera();const request=++garmentRequest;garmentOpen.disabled=true;garmentOpen.textContent="Iniciando cámara...";garmentStatus.textContent="Permite el acceso a la cámara en Chrome.";try{const stream=await openCameraStream("environment");if(request!==garmentRequest){stream.getTracks().forEach(t=>t.stop());return;}garmentStream=stream;garmentCamStart.classList.add("hidden");garmentCamStage.classList.remove("hidden");garmentSnap.disabled=true;await playCamera(garmentVideo,stream);if(request!==garmentRequest)return;garmentSnap.disabled=false;garmentStatus.textContent="Cámara activa. Encuadra la prenda completa.";stream.getVideoTracks()[0]?.addEventListener("ended",()=>{if(request===garmentRequest){stopGarmentCamera();garmentStatus.textContent="Cámara desconectada.";}});}catch(e){if(request===garmentRequest){stopGarmentCamera();garmentCamStart.classList.remove("hidden");garmentStatus.textContent=cameraError(e);}}finally{if(request===garmentRequest){garmentOpen.disabled=false;garmentOpen.textContent="Activar cámara";}}};
    document.getElementById("garmentCancel").onclick=()=>garmentMode(true);
    garmentSnap.onclick=async()=>{const request=garmentRequest;try{const file=await snapshotFile(garmentVideo,"Prenda capturada.jpg");if(request===garmentRequest){setCustomGarment(file);document.dispatchEvent(new CustomEvent("modia:capture",{detail:"garment"}));}}catch(e){if(request===garmentRequest)garmentStatus.textContent=e.message;}};
    garmentDrop.addEventListener("dragover",e=>e.preventDefault());garmentDrop.addEventListener("drop",e=>{e.preventDefault();setCustomGarment(e.dataTransfer.files[0]);});
    window.addEventListener("pagehide",stopGarmentCamera);
    garmentInput.addEventListener("change", (e) => setCustomGarment(e.target.files[0]));
    document.getElementById("changeCustomGarment").addEventListener("click", () => garmentInput.click());
    document.getElementById("removeCustomGarment").addEventListener("click", () => {
      if (customGarmentObjectUrl) URL.revokeObjectURL(customGarmentObjectUrl);
      customGarmentObjectUrl = null;
      garmentInput.value = "";
      customGarmentPreview.classList.add("hidden");
      if (selectedGarment) {
        selectedGarment = null;
        selectedInfo.textContent = "Ninguna prenda seleccionada";
        resetResult(); if(garmentSourceMode==="catalog")garmentCatalogMode();else garmentMode(false); garmentStatus.textContent=""; renderGarments(currentCategory);
      }
      updateTryState();
    });

    document.getElementById("menuToggle").addEventListener("click", () => {
      document.getElementById("nav").classList.toggle("open");
    });

    document.querySelectorAll("#nav a").forEach((a) => {
      a.addEventListener("click", () => {
        document.getElementById("nav").classList.remove("open");
      });
    });


    /* ========================================================================
       ModIA 2026 — microinteracciones y movimiento contextual
       ======================================================================== */
    (() => {
      const root = document.documentElement;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const coarsePointer = window.matchMedia("(pointer: coarse)").matches;

      // Indicador de lectura/progreso superior.
      const progress = document.createElement("div");
      progress.className = "vst-scroll-progress";
      progress.setAttribute("aria-hidden", "true");
      document.body.appendChild(progress);

      let scrollTick = false;
      const updateProgress = () => {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const percent = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
        root.style.setProperty("--vst-scroll", `${percent}%`);
        scrollTick = false;
      };
      window.addEventListener("scroll", () => {
        if (!scrollTick) {
          requestAnimationFrame(updateProgress);
          scrollTick = true;
        }
      }, { passive: true });
      updateProgress();

      if (reduceMotion) return;

      // Aura que acompaña al cursor con suavidad.
      if (!coarsePointer) {
        let pointerRaf = 0;
        window.addEventListener("pointermove", (event) => {
          if (pointerRaf) cancelAnimationFrame(pointerRaf);
          pointerRaf = requestAnimationFrame(() => {
            root.style.setProperty("--vst-pointer-x", `${event.clientX}px`);
            root.style.setProperty("--vst-pointer-y", `${event.clientY}px`);
            pointerRaf = 0;
          });
        }, { passive: true });

        // Atracción magnética muy corta en los botones de acción.
        document.querySelectorAll(".btn-primary-modern, .hero-cta, .btn-secondary-modern").forEach((button) => {
          button.addEventListener("pointermove", (event) => {
            const rect = button.getBoundingClientRect();
            const dx = (event.clientX - rect.left - rect.width / 2) / rect.width;
            const dy = (event.clientY - rect.top - rect.height / 2) / rect.height;
            button.style.setProperty("--vst-mx", `${(dx * 5).toFixed(1)}px`);
            button.style.setProperty("--vst-my", `${(dy * 4).toFixed(1)}px`);
          });
          button.addEventListener("pointerleave", () => {
            button.style.setProperty("--vst-mx", "0px");
            button.style.setProperty("--vst-my", "0px");
          });
        });
      }

      // Aparición progresiva de bloques cuando entran en el viewport.
      const revealItems = document.querySelectorAll(
        ".studio-header, .bento-card, .process-card, .section-head-row, .wardrobe-box"
      );
      revealItems.forEach((item) => item.classList.add("vst-reveal"));
      if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("vst-visible");
              obs.unobserve(entry.target);
            }
          });
        }, { threshold: .12, rootMargin: "0px 0px -36px 0px" });
        revealItems.forEach((item) => observer.observe(item));
      } else {
        revealItems.forEach((item) => item.classList.add("vst-visible"));
      }

      // Aura Galaxy: halo suavizado + polvo estelar y destellos ocasionales.
      if (!coarsePointer) {
        const aura = document.createElement("div");
        aura.className = "vst-cursor-aura";
        aura.setAttribute("aria-hidden", "true");
        document.body.appendChild(aura);

        let targetX = window.innerWidth / 2;
        let targetY = window.innerHeight / 2;
        let currentX = targetX;
        let currentY = targetY;
        let auraRaf = 0;
        let lastParticleAt = 0;
        let lastStarAt = 0;
        let pointerActive = false;

        const addDust = (x, y) => {
          const particle = document.createElement("i");
          particle.className = "vst-cursor-particle";
          const size = 3 + Math.random() * 5;
          particle.style.left = `${x}px`;
          particle.style.top = `${y}px`;
          particle.style.setProperty("--particle-size", `${size.toFixed(1)}px`);
          particle.style.setProperty("--trail-dx", `${(Math.random() - .5) * 34}px`);
          particle.style.setProperty("--trail-dy", `${-10 - Math.random() * 30}px`);
          document.body.appendChild(particle);
          particle.addEventListener("animationend", () => particle.remove(), { once: true });
        };

        const addStar = (x, y) => {
          const star = document.createElement("i");
          star.className = "vst-cursor-star";
          star.textContent = Math.random() > .5 ? "✦" : "✧";
          star.style.left = `${x + (Math.random() - .5) * 12}px`;
          star.style.top = `${y + (Math.random() - .5) * 12}px`;
          star.style.setProperty("--star-size", `${9 + Math.random() * 7}px`);
          star.style.setProperty("--star-dx", `${(Math.random() - .5) * 35}px`);
          star.style.setProperty("--star-dy", `${-15 - Math.random() * 34}px`);
          document.body.appendChild(star);
          star.addEventListener("animationend", () => star.remove(), { once: true });
        };

        const animateAura = () => {
          currentX += (targetX - currentX) * .24;
          currentY += (targetY - currentY) * .24;
          aura.style.left = `${currentX}px`;
          aura.style.top = `${currentY}px`;
          if (Math.abs(targetX - currentX) > .35 || Math.abs(targetY - currentY) > .35) {
            auraRaf = requestAnimationFrame(animateAura);
          } else {
            auraRaf = 0;
          }
        };

        window.addEventListener("pointermove", (event) => {
          targetX = event.clientX;
          targetY = event.clientY;
          if (!pointerActive) {
            pointerActive = true;
            currentX = targetX;
            currentY = targetY;
            aura.classList.add("is-visible");
          }
          if (!auraRaf) auraRaf = requestAnimationFrame(animateAura);

          const now = performance.now();
          if (now - lastParticleAt > 24) {
            lastParticleAt = now;
            addDust(targetX, targetY);
          }
          if (now - lastStarAt > 190) {
            lastStarAt = now;
            if (Math.random() > .38) addStar(targetX, targetY);
          }
        }, { passive: true });

        document.addEventListener("pointerleave", () => {
          pointerActive = false;
          aura.classList.remove("is-visible");
        });
        document.addEventListener("pointerenter", () => {
          if (pointerActive) aura.classList.add("is-visible");
        });

        // Inclinación 3D y reflejo de luz en tarjetas glassmorphism.
        document.querySelectorAll(".bento-card:not(.wardrobe-box):not(.studio-grid > article), .process-card").forEach((card) => {
          card.addEventListener("pointermove", (event) => {
            const rect = card.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - .5;
            const y = (event.clientY - rect.top) / rect.height - .5;
            card.style.setProperty("--vst-card-x", `${((x + .5) * 100).toFixed(1)}%`);
            card.style.setProperty("--vst-card-y", `${((y + .5) * 100).toFixed(1)}%`);
            card.style.transform =
              `perspective(1000px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-3px)`;
          });
          card.addEventListener("pointerleave", () => {
            card.style.transform = "";
            card.style.setProperty("--vst-card-x", "50%");
            card.style.setProperty("--vst-card-y", "50%");
          });
        });
      }
    })();


    /* ========================================================================
       ModIA — mascota flotante interactiva, sin cuadro de fondo
       ======================================================================== */
    (() => {
      const mascot = document.createElement("aside");
      mascot.className = "vst-mascot-sidecard";
      mascot.setAttribute("aria-label", "Asistente virtual de ModIA");
      mascot.innerHTML = `
        <div class="vst-mascot-message" id="vstMascotMessage" aria-live="polite">
          Tu asesora de estilo personal.
        </div>
        <div class="vst-result-mascot" role="button" tabindex="0" aria-label="Interactuar con tu asistente de estilo">
          <div class="vst-mascot-art"><svg viewBox="0 0 180 210" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="stylistJacket" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#b8a0d5"/><stop offset="1" stop-color="#674a8e"/></linearGradient><linearGradient id="stylistHair" x2="1" y2="1"><stop stop-color="#513947"/><stop offset="1" stop-color="#251e2b"/></linearGradient><linearGradient id="stylistSkin" x2="1" y2="1"><stop stop-color="#f6dcc9"/><stop offset="1" stop-color="#cc987e"/></linearGradient></defs>
<path d="M49 99Q35 70 46 42Q57 13 89 13Q124 12 135 44Q146 77 126 123L48 130Z" fill="url(#stylistHair)"/>
<path d="M73 104L70 126 49 137 88 173 131 136 109 125 106 103" fill="url(#stylistSkin)"/>
<path d="M22 198Q24 151 48 139L70 129 90 153 109 129 132 139Q156 151 159 198Z" class="fx-jacket" fill="url(#stylistJacket)"/>
<path d="M71 131L90 153 109 131 116 198H64Z" fill="#f8f0e9"/>
<path d="M48 139L70 129 89 198 59 169 63 157 45 153ZM132 139L109 129 92 198 122 169 117 157 135 153Z" class="fx-lapel" fill="#9474ba" stroke="#cbb8e3" stroke-width=".8"/>
<path d="M57 58Q57 34 89 32Q118 33 123 56L121 83Q117 105 91 116Q67 106 59 85Z" fill="url(#stylistSkin)"/>
<path d="M53 68Q48 38 70 26Q93 11 117 31Q134 42 128 77Q117 59 112 43Q87 62 57 57Z" fill="url(#stylistHair)"/>
<path d="M56 65Q51 96 66 121Q42 105 43 76Z" fill="url(#stylistHair)"/><path d="M125 59Q136 85 119 126L132 112Q146 83 135 53Z" fill="url(#stylistHair)"/>
<path class="fx-brows" d="M66 66Q75 61 83 66M99 66Q108 61 116 66" stroke="#68443f" stroke-width="1.7" stroke-linecap="round"/>
<path d="M66 73Q74 68 83 73Q75 79 66 73ZM99 73Q107 68 116 73Q108 79 99 73Z" fill="#fff6ef" stroke="#68443f" stroke-width="1.2"/>
<g class="vst-mascot-pupil" data-mascot-eye="left"><circle cx="75" cy="73" r="2.8" fill="#49363f"/></g><g class="vst-mascot-pupil" data-mascot-eye="right"><circle cx="107" cy="73" r="2.8" fill="#49363f"/></g>
<path d="M91 75L87 88 92 89" stroke="#b88070" stroke-width="1.2" stroke-linecap="round"/><path class="fx-mouth" d="M82 97Q90 93 99 97Q91 104 82 97Z" fill="#a95f70"/>
<circle cx="59" cy="91" r="4" stroke="#d9b36e" stroke-width="2"/><circle cx="122" cy="91" r="4" stroke="#d9b36e" stroke-width="2"/>
<path d="M76 129Q90 145 104 129" stroke="#d5ac66" stroke-width="1.5"/><circle cx="90" cy="142" r="2.6" fill="#d5ac66"/><path d="M125 155l7 4-7 4-7-4Z" fill="#e5c381"/>
<g class="fx-outfit-extra" aria-hidden="true"></g><g class="fx-point-arm" aria-hidden="true"><path d="M46 145Q26 140 18 115L12 98" stroke="#a58bc7" stroke-width="12" stroke-linecap="round" fill="none"/><path d="M12 98L6 88M12 98L18 89" stroke="#e0af96" stroke-width="5" stroke-linecap="round"/></g></svg></div>
        </div>
        <div class="vst-mascot-hint">ASESORA DE ESTILO</div>`;
      document.body.appendChild(mascot);

      const character = mascot.querySelector(".vst-result-mascot");
      const art = mascot.querySelector(".vst-mascot-art");
      const message = mascot.querySelector("#vstMascotMessage");
      const pupils = [...mascot.querySelectorAll(".vst-mascot-pupil")];

      const setMessage = (text, excited = false) => {
        if (message.textContent.trim() === text) return;
        message.classList.add("is-changing");
        window.setTimeout(() => {
          message.textContent = text;
          document.dispatchEvent(new CustomEvent("modia:mascotmessage", {detail:text}));
          message.classList.remove("is-changing");
        }, 120);
        if (excited) {
          character.classList.remove("is-excited");
          void character.offsetWidth;
          character.classList.add("is-excited");
        }
      };

      const getStageMessage = () => {
        const status = document.getElementById("statusMessage")?.textContent.toLowerCase() || "";
        const selected = document.getElementById("selectedInfo")?.textContent || "";
        const hasGarment = selected && !selected.toLowerCase().includes("ninguna prenda");
        const hasPhoto = hasSubject();
        if (status.includes("descarg")) return "¡Qué bien! Tu look está guardado. ¿Probamos otra combinación?";
        if (status.includes("look aplicado") || status.includes("look listo")) return "¡Ese look te queda genial! Ajusta la luz y guarda tu resultado.";
        if (status.includes("cámara activa")) return "¡Perfecto! Colócate de cuerpo completo y captura tu foto.";
        if (status.includes("falta conectar")) return "¡Foto y prenda listas! Falta conectar la IA.";
        if (hasPhoto && hasGarment) return "¡Ya tenemos foto y prenda! Pulsa «Generar look con IA».";
        if (hasPhoto) return "¡Foto lista! Ahora elige una prenda que te encante.";
        if (status.includes("selecciona un archivo") || status.includes("supera el límite")) return "Ups, revisa tu imagen e inténtalo otra vez. ¡Yo te espero!";
        return "Comencemos con tu fotografía.";
      };

      const statusNode = document.getElementById("statusMessage");
      const selectedNode = document.getElementById("selectedInfo");
      const syncMessage = () => setMessage(getStageMessage(), true);
      if (statusNode) new MutationObserver(syncMessage).observe(statusNode, { childList: true, characterData: true, subtree: true });
      if (selectedNode) new MutationObserver(syncMessage).observe(selectedNode, { childList: true, characterData: true, subtree: true });

      document.getElementById("tryButton")?.addEventListener("click", () => {
        window.setTimeout(() => setMessage(getStageMessage(), true), 60);
      });
      document.getElementById("downloadPngBtn")?.addEventListener("click", () => {
        setMessage("¡Resultado guardado! ¿Qué tal si probamos otro estilo?", true);
      });
      document.getElementById("garmentGrid")?.addEventListener("click", (e) => {
        if (!e.target.closest(".garment-card") || !selectedGarment) return;
        window.setTimeout(() => setMessage(
          hasSubject()
            ? "¡Buena elección! Vamos a ver cómo queda contigo."
            : "¡Esa prenda se ve genial! Primero necesitamos tu foto.", true
        ), 50);
      });
      document.getElementById("garmentInput")?.addEventListener("change", () => {
        window.setTimeout(() => setMessage("¡Prenda añadida! Ahora elige tu foto y creamos la combinación.", true), 100);
      });

      const playfulMessages = [
        "Descubre un estilo que refleje tu esencia.",
        "Combina un blazer con denim para un estilo versátil.",
        "Un accesorio puede transformar tu look.",
        "Explora las combinaciones del catálogo.",
        "¿Probamos un estilo casual, elegante o streetwear?",
        "La elegancia comienza con tu estilo personal.",
        "Prueba una silueta diferente.",
        "¡Tu estilo, tus reglas! Vamos a crear algo único."
      ];
      let playfulIndex = 0;
      const greet = () => {
        playfulIndex = (playfulIndex + 1) % playfulMessages.length;
        setMessage(playfulMessages[playfulIndex], true);
      };
      character.addEventListener("click", greet);
      character.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          greet();
        }
      });
      character.addEventListener("pointerenter", () => setMessage("¿Buscas inspiración? Estoy aquí para asesorarte.", true));

      // Sus pupilas miran al cursor; el cuerpo se inclina y saluda al interactuar.
      let pointerFrame = 0;
      window.addEventListener("pointermove", (event) => {
        if (pointerFrame) return;
        const x = event.clientX;
        const y = event.clientY;
        pointerFrame = requestAnimationFrame(() => {
          const rect = character.getBoundingClientRect();
          const nx = Math.max(-1, Math.min(1, ((x - rect.left) / rect.width - .5) * 2));
          const ny = Math.max(-1, Math.min(1, ((y - rect.top) / rect.height - .5) * 2));
          pupils.forEach((pupil) => {
            const side = pupil.dataset.mascotEye === "left" ? 1 : .86;
            pupil.style.transform = `translate(${(nx * .9 * side).toFixed(2)}px, ${(ny * .65).toFixed(2)}px)`;
          });
          art.style.transform = `translateY(${(ny * 2.8).toFixed(1)}px) rotate(${(nx * 1.5).toFixed(1)}deg)`;
          pointerFrame = 0;
        });
      }, { passive: true });

      // Parpadeo espontáneo sin librerías externas.
      const blink = () => {
        mascot.classList.add("vst-mascot-blink");
        window.setTimeout(() => mascot.classList.remove("vst-mascot-blink"), 170);
      };
      window.setInterval(blink, 4200);

      setMessage(getStageMessage());
    })();

    updateStepper();


/* Encendido de luces, apertura y recorrido de compra. */
(() => {
 const entrance=document.getElementById('boutiqueEntrance'), lamp=document.getElementById('boutiqueLamp'), enter=document.getElementById('boutiqueEnter');
 const tour=document.getElementById('shopTour'), start=document.getElementById('tourStart');
 const steps=[['#inicio','Bienvenida a ModIA','Explora los looks de la galería y descubre tu estilo.'],['.studio-person','Tu fotografía','Sube una foto completa, usa la cámara o elige una modelo.'],['.garment-workspace','Tu prenda','Elige una de las prendas de la colección, sube una imagen o fotografía tu propia prenda.'],['.studio-result','Tu nuevo look','Genera el look cuando el servicio IA esté conectado. Ajusta la luz y el zoom del resultado.'],['#como-funciona','¡Disfruta tu visita!','Ya conoces las funciones. Puedes repetir el recorrido cuando quieras.']];
 let index=0, target=null, opening=false, lit=false;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function showStep(){target?.classList.remove('tour-highlight');const [selector,title,desc]=steps[index];target=document.querySelector(selector);target?.classList.add('tour-highlight');target?.scrollIntoView({behavior:reduced?'instant':'smooth',block:'start'});document.getElementById('tourCount').textContent=`PARADA ${index+1} DE ${steps.length}`;document.getElementById('tourProgress').style.width=`${(index+1)/steps.length*100}%`;document.getElementById('tourTitle').textContent=title;document.getElementById('tourText').textContent=desc;document.getElementById('tourPrev').disabled=index===0;document.getElementById('tourNext').textContent=index===steps.length-1?'Finalizar ✓':'Siguiente →';}
 function closeTour(){target?.classList.remove('tour-highlight');document.body.classList.remove("atelier-tour-active");tour.hidden=true;start.hidden=false;start.focus({preventScroll:true});}
 function begin(){index=0;start.hidden=true;document.body.classList.add("atelier-tour-active");tour.hidden=false;showStep();document.getElementById('tourClose').focus({preventScroll:true});}
 start.addEventListener('click',begin);document.getElementById('tourClose').addEventListener('click',closeTour);document.getElementById('tourPrev').addEventListener('click',()=>{if(index>0){index--;showStep();}});document.getElementById('tourNext').addEventListener('click',()=>{if(index===steps.length-1)closeTour();else{index++;showStep();}});
 const page=Array.from(document.body.children).filter(el=>el!==entrance&&el.tagName!=='SCRIPT');const previous=page.map(el=>el.inert);
 entrance.hidden=false;document.body.classList.add('boutique-locked');page.forEach(el=>el.inert=true);lamp.focus({preventScroll:true});
 lamp.addEventListener('click',()=>{if(opening)return;lit=!lit;entrance.classList.toggle('is-lit',lit);lamp.setAttribute('aria-pressed',String(lit));lamp.setAttribute('aria-label',lit?'Apagar las luces':'Encender las luces');document.getElementById('lampLabel').textContent=lit?'Tira del cordón para apagar':'Tira del cordón para iluminar';document.getElementById('shopStatus').textContent=lit?'Boutique iluminada':'Luces apagadas';enter.hidden=!lit;});
 let pull=null, dragged=false, suppressUntil=0;
 lamp.addEventListener('click',e=>{if(e.isTrusted&&performance.now()<suppressUntil)e.stopImmediatePropagation();},true);
 lamp.addEventListener('pointerdown',e=>{if(e.button!==0||opening)return;pull={id:e.pointerId,y:e.clientY};dragged=false;lamp.setPointerCapture(e.pointerId);lamp.classList.add('is-pulling');});
 lamp.addEventListener('pointermove',e=>{if(!pull||pull.id!==e.pointerId)return;const d=Math.max(0,Math.min(35,e.clientY-pull.y));lamp.style.setProperty('--pull',d+'px');if(d>18)dragged=true;});
 function endPull(e){if(!pull||pull.id!==e.pointerId)return;const fire=dragged&&e.type!=='pointercancel';pull=null;lamp.classList.remove('is-pulling');lamp.style.setProperty('--pull','0px');if(fire){lamp.click();suppressUntil=performance.now()+350;}}
 lamp.addEventListener('pointerup',endPull);lamp.addEventListener('pointercancel',endPull);
 enter.addEventListener('click',()=>{if(!lit||opening)return;opening=true;document.dispatchEvent(new Event("modia:entrance"));entrance.classList.add('is-opening');const finish=()=>{entrance.hidden=true;page.forEach((el,i)=>el.inert=previous[i]);document.body.classList.remove('boutique-locked');start.hidden=false;document.querySelector('.btn-hero-primary')?.focus({preventScroll:true});};if(reduced)finish();else {setTimeout(()=>entrance.classList.add('is-dissolving'),750);setTimeout(finish,1950);}});
 entrance.addEventListener('keydown',e=>{if(e.key==='Tab'){e.preventDefault();(lit&&document.activeElement===lamp?enter:lamp).focus();}});
})();
