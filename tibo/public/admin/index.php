<?php
$isHttps =
  (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
  || (isset($_SERVER['HTTP_X_FORWARDED_PROTO']) && $_SERVER['HTTP_X_FORWARDED_PROTO'] === 'https');

session_set_cookie_params([
  'lifetime' => 0,
  'path' => '/',
  'secure' => $isHttps,
  'httponly' => true,
  'samesite' => 'Lax',
]);
session_start();

$ADMIN_KEY = getenv('TIBO_ADMIN_KEY');
if ($ADMIN_KEY === false || $ADMIN_KEY === '') $ADMIN_KEY = getenv('ADMIN_KEY');
if ($ADMIN_KEY === false || $ADMIN_KEY === '') $ADMIN_KEY = 'Interface-12%';

if (isset($_GET['logout'])) {
  $_SESSION = [];
  if (ini_get('session.use_cookies')) {
    $params = session_get_cookie_params();
    setcookie(session_name(), '', time() - 42000, $params['path'], $params['domain'], $params['secure'], $params['httponly']);
  }
  session_destroy();
  header('Location: /admin/');
  exit;
}

$loginError = null;
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  $key = (string)($_POST['key'] ?? '');
  if (hash_equals($ADMIN_KEY, $key)) {
    $_SESSION['is_admin'] = true;
    header('Location: /admin/index.php');
    exit;
  }
  $loginError = 'Clé invalide.';
}

$isAdmin = !empty($_SESSION['is_admin']);
if (!$isAdmin) {
  http_response_code(401);
  ?>
  <!doctype html>
  <html lang="fr">
  <head>
    <meta charset="utf-8" />
    <title>CMS Pro – Connexion</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      :root { --bg:#F8F9FA; --text:#2C3E50; --accent:#3498DB; --danger:#E74C3C; }
      * { box-sizing: border-box; }
      body { margin:0; font-family: Inter, system-ui, -apple-system, Segoe UI, Roboto, "Open Sans", sans-serif; background: var(--bg); color: var(--text); min-height:100vh; display:flex; align-items:center; justify-content:center; }
      .card { background:#fff; border:1px solid #e5e8ea; border-radius:12px; padding:18px; width:min(420px, 92vw); }
      h1 { font-size:18px; margin:0 0 12px 0; }
      label { display:block; font-size:14px; margin:8px 0 4px; }
      input { width:100%; padding:10px; border:1px solid #dce3e8; border-radius:10px; }
      .btn { margin-top:12px; width:100%; padding:10px 12px; border-radius:10px; border:1px solid #dce3e8; background: var(--accent); color:#fff; cursor:pointer; }
      .err { margin-top:10px; color: var(--danger); font-size:13px; }
    </style>
  </head>
  <body>
    <form class="card" method="post" autocomplete="off">
      <h1>Connexion CMS Pro</h1>
      <label>Clé admin</label>
      <input name="key" type="password" placeholder="Entrer la clé..." autofocus />
      <button class="btn" type="submit">Se connecter</button>
      <?php if ($loginError) { ?><div class="err"><?= htmlspecialchars($loginError, ENT_QUOTES, 'UTF-8') ?></div><?php } ?>
    </form>
  </body>
  </html>
  <?php
  exit;
}
?>
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8" />
  <title>CMS Pro – Gestion Produit</title>
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <style>
    :root {
      --sidebar: #2C3E50;
      --accent: #3498DB;
      --success: #2ECC71;
      --danger: #E74C3C;
      --bg: #F8F9FA;
      --text: #2C3E50;
    }
    * { box-sizing: border-box; }
    body { margin:0; font-family: Inter, system-ui, -apple-system, Segoe UI, Roboto, "Open Sans", sans-serif; color: var(--text); background: var(--bg); }
    .layout { display:flex; min-height: 100vh; }
    .sidebar { width: 240px; background: var(--sidebar); color: #fff; padding: 20px; }
    .sidebar h2 { font-size: 18px; margin: 0 0 16px 0; }
    .menu a { display:block; color:#cfe0f0; padding:10px 8px; border-radius:8px; text-decoration:none; }
    .menu a.active, .menu a:hover { background: rgba(255,255,255,0.1); color:#fff; }
    .content { flex:1; display:flex; flex-direction:column; }
    .topbar { background:#fff; border-bottom:1px solid #e5e8ea; padding:10px 16px; display:flex; gap:8px; align-items:center; justify-content:flex-end; position: sticky; top:0; z-index: 10;}
    .btn { padding:8px 12px; border-radius:8px; border:1px solid #dce3e8; background:#fff; cursor:pointer; }
    .btn.primary { background: var(--accent); color:#fff; border-color: var(--accent); }
    .btn.success { background: var(--success); color:#fff; border-color: var(--success); }
    .btn.danger { background: var(--danger); color:#fff; border-color: var(--danger); }
    .container { padding: 20px; }
    .tabs { display:flex; gap:8px; flex-wrap: wrap; }
    .tab { padding:10px 14px; background:#fff; border:1px solid #dce3e8; border-radius:8px; cursor:pointer; }
    .tab.active { background: var(--accent); color:#fff; border-color: var(--accent); }
    .card { background:#fff; border:1px solid #e5e8ea; border-radius:12px; padding:16px; margin-top:16px; }
    label { display:block; font-size:14px; margin:8px 0 4px; }
    input[type="text"], input[type="number"], select, textarea { width:100%; padding:8px; border:1px solid #dce3e8; border-radius:8px; }
    textarea { min-height:120px; }
    .row { display:flex; gap:16px; }
    .row > div { flex:1; }
    .swatches { display:flex; gap:8px; flex-wrap: wrap; }
    .swatch { width:28px; height:28px; border-radius:50%; border:2px solid #fff; outline:2px solid #dce3e8; cursor:pointer; }
    .swatch.selected { outline-color: var(--accent); }
    .sizes { display:flex; gap:8px; flex-wrap: wrap; }
    .size { padding:6px 10px; border:1px solid #dce3e8; border-radius:8px; cursor:pointer; background:#f7f9fb; }
    .size.selected { background:#eaf4ff; border-color: var(--accent); }
    .gallery { display:grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap:12px; }
    .thumb { border:1px solid #dce3e8; border-radius:8px; padding:8px; position:relative; background:#fafbfc; }
    .thumb img { width:100%; height:100px; object-fit:cover; border-radius:6px; }
    .thumb .primary { position:absolute; top:8px; left:8px; background: var(--accent); color:#fff; padding:4px 6px; border-radius:6px; font-size:12px; }
    .thumb .actions { display:flex; gap:6px; margin-top:8px; }
    .muted { color:#667; font-size:13px; }
    .status.ok { color: var(--success); }
    .status.err { color: var(--danger); }
    @media (max-width: 1199px) { .sidebar { width: 72px; } .sidebar .menu a { text-align: center; } .sidebar h2 { display:none; } }
    @media (max-width: 767px) { .tabs { display:block; } .tab { margin-bottom:8px; } .row { display:block; } .topbar { position: static; } }
  </style>
</head>
<body>
<div class="layout">
  <aside class="sidebar">
    <h2>CMS Pro</h2>
    <nav class="menu">
      <a class="active" href="#">Gestion de produit</a>
      <a href="#">Discount</a>
      <a href="#">Pixels</a>
      <a href="#">Orders</a>
      <a href="#">Gestion de stock</a>
      <a href="#">CRM</a>
    </nav>
    <div class="card" style="background:rgba(255,255,255,0.08); color:#fff;">
      <div class="muted" style="color:#cfe0f0;">Session admin active</div>
      <input id="adminKey" type="password" value="" style="display:none;" />
      <button id="loadProducts" class="btn" style="margin-top:8px;">Charger produits</button>
      <a class="btn danger" href="/admin/index.php?logout=1" style="display:block; text-align:center; margin-top:8px; text-decoration:none;">Déconnexion</a>
      <div id="status" class="muted"></div>
    </div>
  </aside>

  <main class="content">
    <div class="topbar">
      <button class="btn" id="actionSaveDraft">Enregistrer</button>
      <button class="btn" id="actionPreview">Aperçu</button>
      <button class="btn success" id="actionPublish">Publier</button>
      <button class="btn danger" id="actionDelete">Supprimer</button>
      <button class="btn" id="actionDuplicate">Dupliquer</button>
    </div>

    <div class="container">
      <div class="row">
        <div>
          <label>Produit</label>
          <select id="productSelect"></select>
        </div>
        <div>
          <label>Statut</label>
          <select id="publishStatus">
            <option value="true">Publié</option>
            <option value="false">Brouillon</option>
          </select>
        </div>
      </div>

      <div class="tabs" id="tabs">
        <div class="tab active" data-tab="general">Informations générales</div>
        <div class="tab" data-tab="gallery">Galerie</div>
        <div class="tab" data-tab="features">Caractéristiques & Livraison</div>
        <div class="tab" data-tab="lifestyle">Lifestyle</div>
        <div class="tab" data-tab="quality">Qualité</div>
        <div class="tab" data-tab="details">Les Détails</div>
        <div class="tab" data-tab="reviews">Avis clients</div>
      </div>

      <!-- Onglet 1: Informations générales -->
      <section class="card" data-pane="general">
        <div class="row">
          <div>
            <label>Titre du produit</label>
            <input id="pName" type="text" placeholder="Entrez le titre du produit" />
          </div>
          <div>
            <label>Catégorie</label>
            <select id="pCategory">
              <option value="boots">Boots (Adulte)</option>
              <option value="boots_cadet">Boots Cadet</option>
              <option value="sneakers">Sneakers</option>
            </select>
          </div>
        </div>
      
        <div class="row">
          <div>
            <label>Prix</label>
            <input id="pPrice" type="number" step="0.01" placeholder="375" />
          </div>
          <div>
            <label>Devise</label>
            <select id="pCurrency">
              <option>Dh</option><option>€</option><option>$</option>
            </select>
          </div>
          <div>
            <label>Rating</label>
            <select id="pRating"><option>0</option><option>1</option><option>2</option><option>3</option><option>4</option><option selected>5</option></select>
          </div>
        </div>

        <label>Couleurs (swatches)</label>
        <div class="swatches" id="pColors"></div>
        <!-- Ligne avec 3 champs: couleur, SKU, miniature -->
        <div class="row">
          <div><input type="text" id="newColor" placeholder="#795548" /></div>
          <div><input type="text" id="newColorSku" placeholder="SKU ex: CAD-BROWN" /></div>
          <div><input type="text" id="newColorThumb" placeholder="URL vignette (uploads/xxx.webp)" /></div>
        </div>
        <button class="btn" id="addColor">Ajouter couleur</button>

        <label>Tailles</label>
        <div class="sizes" id="pSizes"></div>
        <input type="text" id="newSize" placeholder="ex: 40" />
        <button class="btn" id="addSize">Ajouter taille</button>

        <label>Description (HTML riche)</label>
        <textarea id="pDesc" placeholder="Description..."></textarea>

        <div class="muted">Conseil: utilisez du HTML simple (strong, em, ul/li).</div>
      </section>

      <!-- Onglet 2: Galerie -->
      <section class="card" data-pane="gallery" style="display:none;">
        <div class="row">
          <div>
            <label>Upload images (drag & drop)</label>
            <div id="dropzone" class="card" style="min-height:140px; border-style:dashed; text-align:center; display:flex; align-items:center; justify-content:center;">
              Glissez vos images ici ou cliquez pour parcourir
            </div>
            <input type="file" id="fileInput" multiple accept=".jpg,.jpeg,.png,.webp" style="display:none;" />
          </div>
        </div>
        <div class="gallery" id="gallery"></div>
        <div class="muted">Formats: JPG, PNG, WebP. Max 5MB par fichier.</div>
      </section>

      <!-- Onglet 3: Caractéristiques & Livraison -->
      <section class="card" data-pane="features" style="display:none;">
        <h3>Caractéristiques</h3>
        <div id="featuresList"></div>
        <div class="row">
          <div><input id="featIcon" type="text" placeholder="Icône (ex: check)" /></div>
          <div><input id="featTitle" type="text" placeholder="Titre" /></div>
          <div><input id="featDesc" type="text" placeholder="Description" /></div>
        </div>
        <button class="btn" id="addFeature">Ajouter une caractéristique</button>

        <hr style="margin:16px 0;" />
        <h3>Livraison & Retour</h3>
        <label>Titre</label>
        <input id="shipTitle" type="text" placeholder="Livraison & Retour" />
        <label>Contenu (accordéon)</label>
        <textarea id="shipContent" placeholder="Conditions..."></textarea>
        <label>Activer cette section</label>
        <select id="shipEnabled"><option value="true">ON</option><option value="false">OFF</option></select>
      </section>

      <!-- Onglet 4: Lifestyle -->
      <section class="card" data-pane="lifestyle" style="display:none;">
        <label>Image plein écran</label>
        <input id="lifeImage" type="text" placeholder="/uploads/xxx.webp" />
        <button class="btn" id="uploadLife">Uploader</button>
        <label>Slogan</label>
        <input id="lifeHeadline" type="text" />
        <label>Sous-titre</label>
        <input id="lifeSub" type="text" />
        <label>Alignement</label>
        <select id="lifeAlign"><option>left</option><option>center</option><option>right</option></select>
        <label>Couleur de texte</label>
        <input id="lifeColor" type="text" placeholder="#ffffff" />
        <label>Activer</label>
        <select id="lifeEnabled"><option value="true">ON</option><option value="false">OFF</option></select>
      </section>

      <!-- Onglet 5: Qualité -->
      <section class="card" data-pane="quality" style="display:none;">
        <label>Image qualité</label>
        <input id="qualImage" type="text" placeholder="/uploads/xxx.jpg" />
        <button class="btn" id="uploadQual">Uploader</button>
        <label>Titre de section</label>
        <input id="qualTitle" type="text" />
        <label>Description (HTML)</label>
        <textarea id="qualDesc"></textarea>
        <h3>Points qualité</h3>
        <div id="qualityPoints"></div>
        <div class="row">
          <div><input id="qpIcon" type="text" placeholder="Icône/checkbox" /></div>
          <div><input id="qpText" type="text" placeholder="Texte" /></div>
        </div>
        <button class="btn" id="addQualityPoint">Ajouter un point</button>
        <label>Activer</label>
        <select id="qualEnabled"><option value="true">ON</option><option value="false">OFF</option></select>
      </section>

      <!-- Onglet 6: Les Détails -->
      <section class="card" data-pane="details" style="display:none;">
        <label>Image principale</label>
        <input id="detailsImage" type="text" placeholder="/uploads/xxx.jpg" />
        <button class="btn" id="uploadDetails">Uploader</button>
        <h3>Annotations visuelles</h3>
        <div class="row">
          <div style="flex:2;">
            <div id="detailsCanvas" class="card" style="min-height:360px; position:relative; display:flex; align-items:center; justify-content:center; background:#f7f9fb;">
              <span class="muted">Cliquez pour ajouter/déplacer un point</span>
            </div>
          </div>
          <div style="flex:1;">
            <div id="annotations"></div>
            <button class="btn" id="addAnnotation">Ajouter un point</button>
          </div>
        </div>
        <label>Activer</label>
        <select id="detailsEnabled"><option value="true">ON</option><option value="false">OFF</option></select>
      </section>

      <!-- Onglet 7: Avis clients -->
      <section class="card" data-pane="reviews" style="display:none;">
        <div id="reviewsList"></div>
        <h3>Ajouter un avis</h3>
        <div class="row">
          <div><input id="revName" type="text" placeholder="Nom du client" /></div>
          <div><select id="revRating"><option>1</option><option>2</option><option>3</option><option>4</option><option selected>5</option></select></div>
        </div>
        <label>Commentaire</label>
        <textarea id="revComment"></textarea>
        <label>Date</label>
        <input id="revDate" type="text" placeholder="YYYY-MM-DD" />
        <label>Photo profil (URL, optionnel)</label>
        <input id="revAvatar" type="text" />
        <label>Approuvé</label>
        <select id="revApproved"><option value="true">Oui</option><option value="false">Non</option></select>
        <button class="btn" id="addReview">Enregistrer l’avis</button>
      </section>

      <div id="saveStatus" class="muted status"></div>
    </div>
  </main>
</div>

<script>
// Etat global
const status = document.getElementById('status');
const saveStatus = document.getElementById('saveStatus');
const adminKeyInput = document.getElementById('adminKey');
const productSelect = document.getElementById('productSelect');
let currentSlug = null;

function getAdminHeaders() {
  const key = adminKeyInput ? adminKeyInput.value.trim() : '';
  return key ? { 'X-ADMIN-KEY': key } : {};
}

// Tabs
document.querySelectorAll('.tab').forEach(t => t.onclick = () => {
  document.querySelectorAll('.tab').forEach(x => x.classList.remove('active'));
  t.classList.add('active');
  const tab = t.getAttribute('data-tab');
  document.querySelectorAll('[data-pane]').forEach(p => p.style.display = (p.getAttribute('data-pane') === tab) ? '' : 'none');
});

// Charger produits
document.getElementById('loadProducts').onclick = async () => {
  status.textContent = 'Chargement...';
  try {
    const res = await fetch('/api/products');
    const json = await res.json();
    if (!json.ok) throw new Error(json.error || 'Erreur');
    productSelect.innerHTML = json.data.map(p => `<option value="${p.slug}">${p.name} (${p.slug})</option>`).join('');
    currentSlug = json.data.length ? json.data[0].slug : null;
    status.textContent = 'Produits chargés.';
    if (currentSlug) loadProduct(currentSlug);
  } catch (e) {
    status.textContent = 'Erreur: ' + e.message;
  }
};

productSelect.onchange = () => {
  currentSlug = productSelect.value;
  loadProduct(currentSlug);
};

async function loadProduct(slug) {
  saveStatus.textContent = 'Chargement produit...';
  const res = await fetch(`/api/products/${slug}`);
  const json = await res.json();
  if (!json.ok) { saveStatus.textContent = 'Erreur: ' + (json.error || ''); return; }

  const p = json.product;
  const sections = json.sections || {};

  // General
  const general = sections.general?.content || {};
  document.getElementById('pName').value = p.name || '';
  document.getElementById('pCategory').value = p.category || 'boots';
  document.getElementById('pPrice').value = p.price_base || 0;
  document.getElementById('pCurrency').value = general.currency || 'Dh';
  document.getElementById('pRating').value = general.rating ?? 5;
  renderSwatches(general.colors || []);
  renderSizes(general.sizes || []);
  document.getElementById('pDesc').value = general.description_html || '';
  document.getElementById('publishStatus').value = (general.published ?? true) ? 'true' : 'false';

  // Galerie
  renderGallery((sections.gallery?.content?.images) || []);

  // Features/Shipping
  renderFeatures(sections.features?.content?.items || []);
  document.getElementById('shipTitle').value = sections.shipping?.title || 'Livraison & Retour';
  document.getElementById('shipContent').value = sections.shipping?.content?.text || '';
  document.getElementById('shipEnabled').value = (sections.shipping?.content?.enabled ?? true) ? 'true' : 'false';

  // Lifestyle
  document.getElementById('lifeImage').value = sections.lifestyle?.image_url || '';
  document.getElementById('lifeHeadline').value = sections.lifestyle?.content?.headline || '';
  document.getElementById('lifeSub').value = sections.lifestyle?.content?.sub || '';
  document.getElementById('lifeAlign').value = sections.lifestyle?.content?.align || 'center';
  document.getElementById('lifeColor').value = sections.lifestyle?.content?.color || '#ffffff';
  document.getElementById('lifeEnabled').value = (sections.lifestyle?.content?.enabled ?? true) ? 'true' : 'false';

  // Quality
  document.getElementById('qualImage').value = sections.quality?.image_url || '';
  document.getElementById('qualTitle').value = sections.quality?.title || '';
  document.getElementById('qualDesc').value = sections.quality?.content?.description_html || '';
  document.getElementById('qualEnabled').value = (sections.quality?.content?.enabled ?? true) ? 'true' : 'false';
  renderQualityPoints(sections.quality?.content?.points || []);

  // Details
  document.getElementById('detailsImage').value = sections.details?.image_url || '';
  document.getElementById('detailsEnabled').value = (sections.details?.content?.enabled ?? true) ? 'true' : 'false';
  renderAnnotations(sections.details?.content?.annotations || []);
  setupDetailsCanvas();

  // Reviews
  loadReviews(slug);

  saveStatus.textContent = '';
}

// Swatches & tailles
// fonction renderSwatches
function renderSwatches(colors) {
  const wrap = document.getElementById('pColors');
  wrap.innerHTML = '';
  colors.forEach(c => {
    const color = typeof c === 'string' ? c : (c.color || '#cccccc');
    const sku = typeof c === 'string' ? '' : (c.sku || '');
    const thumb = typeof c === 'string' ? '' : (c.thumb || '');

    // Conteneur ligne (pour afficher inputs dynamiques par couleur)
    const item = document.createElement('div');
    item.className = 'row';
    item.style.flex = '1 1 100%';

    // Aperçu swatch
    const preview = document.createElement('div');
    preview.className = 'swatch selected';
    preview.style.background = color;
    preview.style.marginRight = '8px';
    preview.dataset.color = color;
    preview.dataset.sku = sku;
    preview.dataset.thumb = thumb;

    // Input couleur lié à l’aperçu
    const colorInput = document.createElement('input');
    colorInput.type = 'text';
    colorInput.placeholder = '#000000';
    colorInput.value = color;
    colorInput.onchange = () => {
      const v = colorInput.value.trim();
      preview.style.background = v;
      preview.dataset.color = v;
    };

    // Input SKU
    const skuInput = document.createElement('input');
    skuInput.type = 'text';
    skuInput.placeholder = 'SKU ex: CAD-BROWN';
    skuInput.value = sku;
    skuInput.onchange = () => {
      preview.dataset.sku = skuInput.value.trim();
    };

    // Input URL vignette
    const thumbInput = document.createElement('input');
    thumbInput.type = 'text';
    thumbInput.placeholder = 'URL vignette (uploads/xxx.webp)';
    thumbInput.value = thumb;
    thumbInput.onchange = () => {
      preview.dataset.thumb = thumbInput.value.trim();
    };

    // Bouton suppression
    const removeBtn = document.createElement('button');
    removeBtn.className = 'btn danger';
    removeBtn.textContent = 'Supprimer';
    removeBtn.onclick = () => { wrap.removeChild(item); };

    item.append(preview, colorInput, skuInput, thumbInput, removeBtn);
    wrap.appendChild(item);
  });
}
// handler du bouton Ajouter couleur
document.getElementById('addColor').onclick = () => {
  const color = document.getElementById('newColor').value.trim();
  const sku = document.getElementById('newColorSku') ? document.getElementById('newColorSku').value.trim() : '';
  const thumb = document.getElementById('newColorThumb') ? document.getElementById('newColorThumb').value.trim() : '';
  if (!color) return;

  const wrap = document.getElementById('pColors');

  // Conteneur ligne pour cette nouvelle couleur
  const item = document.createElement('div');
  item.className = 'row';
  item.style.flex = '1 1 100%';

  // Aperçu swatch
  const preview = document.createElement('div');
  preview.className = 'swatch selected';
  preview.style.background = color;
  preview.style.marginRight = '8px';
  preview.dataset.color = color;
  preview.dataset.sku = sku;
  preview.dataset.thumb = thumb;

  // Input couleur lié à l’aperçu
  const colorInput = document.createElement('input');
  colorInput.type = 'text';
  colorInput.placeholder = '#000000';
  colorInput.value = color;
  colorInput.onchange = () => {
    const v = colorInput.value.trim();
    preview.style.background = v;
    preview.dataset.color = v;
  };

  // Input SKU
  const skuInput = document.createElement('input');
  skuInput.type = 'text';
  skuInput.placeholder = 'SKU ex: CAD-BROWN';
  skuInput.value = sku;
  skuInput.onchange = () => {
    preview.dataset.sku = skuInput.value.trim();
  };

  // Input URL vignette
  const thumbInput = document.createElement('input');
  thumbInput.type = 'text';
  thumbInput.placeholder = 'URL vignette (uploads/xxx.webp)';
  thumbInput.value = thumb;
  thumbInput.onchange = () => {
    preview.dataset.thumb = thumbInput.value.trim();
  };

  // Bouton suppression
  const removeBtn = document.createElement('button');
  removeBtn.className = 'btn danger';
  removeBtn.textContent = 'Supprimer';
  removeBtn.onclick = () => { wrap.removeChild(item); };

  item.append(preview, colorInput, skuInput, thumbInput, removeBtn);
  wrap.appendChild(item);

  // Nettoyage des inputs globaux (si présents)
  document.getElementById('newColor').value = '';
  if (document.getElementById('newColorSku')) document.getElementById('newColorSku').value = '';
  if (document.getElementById('newColorThumb')) document.getElementById('newColorThumb').value = '';
};

function renderSizes(sizes) {
  const wrap = document.getElementById('pSizes');
  wrap.innerHTML = '';
  sizes.forEach(s => {
    const d = document.createElement('div');
    d.className = 'size selected';
    d.textContent = s;
    d.onclick = () => { wrap.removeChild(d); };
    wrap.appendChild(d);
  });
}
document.getElementById('addSize').onclick = () => {
  const val = document.getElementById('newSize').value.trim();
  if (!val) return;
  const wrap = document.getElementById('pSizes');
  const d = document.createElement('div');
  d.className = 'size selected'; d.textContent = val;
  d.onclick = () => { wrap.removeChild(d); };
  wrap.appendChild(d);
  document.getElementById('newSize').value = '';
};

// Sauvegarde "Informations générales"
document.getElementById('actionSaveDraft').onclick = async () => {
  if (!currentSlug) return;
  const colors = Array.from(document.querySelectorAll('#pColors .swatch')).map(d => d.style.background);
  const sizes = Array.from(document.querySelectorAll('#pSizes .size')).map(d => d.textContent);
  const payload = {
    slug: currentSlug,
    name: document.getElementById('pName').value,
    category: document.getElementById('pCategory').value,
    price: parseFloat(document.getElementById('pPrice').value || '0'),
    currency: document.getElementById('pCurrency').value,
    rating: parseInt(document.getElementById('pRating').value || '5'),
    colors, sizes,
    description_html: document.getElementById('pDesc').value,
    published: document.getElementById('publishStatus').value === 'true'
  };
  saveStatus.textContent = 'Enregistrement...';
  try {
    const res = await fetch('/api/admin/product', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...getAdminHeaders() },
      body: JSON.stringify(payload)
    });
    const json = await res.json();
    if (!json.ok) throw new Error(json.error || 'Erreur');
    saveStatus.textContent = 'Enregistré ✔️';
    saveStatus.className = 'status ok';
  } catch (e) {
    saveStatus.textContent = 'Erreur: ' + e.message;
    saveStatus.className = 'status err';
  }
};

// Galerie
const dropzone = document.getElementById('dropzone');
dropzone.onclick = () => document.getElementById('fileInput').click();
dropzone.ondragover = e => { e.preventDefault(); dropzone.style.opacity = 0.9; };
dropzone.ondragleave = e => { e.preventDefault(); dropzone.style.opacity = 1; };
dropzone.ondrop = e => { e.preventDefault(); dropzone.style.opacity = 1; uploadFiles(e.dataTransfer.files); };
document.getElementById('fileInput').onchange = e => uploadFiles(e.target.files);

let galleryImages = [];
function renderGallery(images) {
  galleryImages = images;
  const wrap = document.getElementById('gallery'); wrap.innerHTML = '';
  images.forEach((img, idx) => {
    const c = document.createElement('div'); c.className = 'thumb';
    c.innerHTML = `<img src="${img.url}" alt=""/>
      ${img.is_primary ? '<span class="primary">Primary</span>' : ''}
      <div class="actions">
        <button class="btn">Définir principale</button>
        <button class="btn danger">Supprimer</button>
      </div>`;
    c.querySelector('.actions .btn').onclick = () => setPrimary(idx);
    c.querySelector('.actions .btn.danger').onclick = () => { galleryImages.splice(idx,1); renderGallery(galleryImages); saveGallery(); };
    wrap.appendChild(c);
  });
  saveGalleryDebounced();
}
function setPrimary(idx) {
  galleryImages = galleryImages.map((x,i) => ({...x, is_primary: i===idx}));
  renderGallery(galleryImages);
  saveGallery();
}
async function uploadFiles(files) {
  for (const f of files) {
    const fd = new FormData(); fd.append('file', f);
    const res = await fetch('/api/admin/upload', { method: 'POST', headers: { ...getAdminHeaders() }, body: fd });
    const json = await res.json();
    if (json.ok) {
      galleryImages.push({ url: json.url, is_primary: galleryImages.length === 0 });
    }
  }
  renderGallery(galleryImages);
  saveGallery();
}
const saveGalleryDebounced = debounce(saveGallery, 600);
async function saveGallery() {
  if (!currentSlug) return;
  const payload = { slug: currentSlug, section_key: 'gallery', title: 'Galerie', content: { images: galleryImages } };
  await fetch('/api/admin/sections', { method: 'POST', headers: { 'Content-Type':'application/json', ...getAdminHeaders() }, body: JSON.stringify(payload) });
}

// Features & Shipping
function renderFeatures(items) {
  const wrap = document.getElementById('featuresList'); wrap.innerHTML = '';
  items.forEach((it, idx) => {
    const row = document.createElement('div'); row.className = 'row'; row.innerHTML = `
      <div><input type="text" value="${it.icon || ''}" /></div>
      <div><input type="text" value="${it.title || ''}" /></div>
      <div><input type="text" value="${it.desc || ''}" /></div>
      <div><button class="btn danger">Supprimer</button></div>`;
    row.querySelector('.btn.danger').onclick = () => { items.splice(idx,1); renderFeatures(items); saveFeatures(items); };
    wrap.appendChild(row);
  });
  document.getElementById('addFeature').onclick = () => { items.push({icon: document.getElementById('featIcon').value, title: document.getElementById('featTitle').value, desc: document.getElementById('featDesc').value}); renderFeatures(items); saveFeatures(items); };
}
async function saveFeatures(items) {
  await fetch('/api/admin/sections', { method:'POST', headers:{'Content-Type':'application/json', ...getAdminHeaders()}, body: JSON.stringify({ slug: currentSlug, section_key: 'features', title: 'Caractéristiques', content: { items } }) });
  const shipping = { title: document.getElementById('shipTitle').value, content:{ text: document.getElementById('shipContent').value, enabled: document.getElementById('shipEnabled').value==='true' } };
  await fetch('/api/admin/sections', { method:'POST', headers:{'Content-Type':'application/json', ...getAdminHeaders()}, body: JSON.stringify({ slug: currentSlug, section_key: 'shipping', title: shipping.title, content: shipping }) });
}

// Lifestyle & Quality uploads (via /admin/upload)
document.getElementById('uploadLife').onclick = () => pickAndUploadUrl('lifeImage');
document.getElementById('uploadQual').onclick = () => pickAndUploadUrl('qualImage');
document.getElementById('uploadDetails').onclick = () => pickAndUploadUrl('detailsImage');
async function pickAndUploadUrl(inputId) {
  const inp = document.createElement('input'); inp.type='file'; inp.accept='.jpg,.jpeg,.png,.webp';
  inp.onchange = async e => {
    const fd = new FormData(); fd.append('file', e.target.files[0]);
    const res = await fetch('/api/admin/upload', { method:'POST', headers:{...getAdminHeaders()}, body: fd });
    const json = await res.json(); if (json.ok) document.getElementById(inputId).value = json.url;
  };
  inp.click();
}

// Lifestyle/Quality save on change
['lifeImage','lifeHeadline','lifeSub','lifeAlign','lifeColor','lifeEnabled','qualImage','qualTitle','qualDesc','qualEnabled'].forEach(id => {
  document.getElementById(id).onchange = debounce(async () => {
    await fetch('/api/admin/sections', { method:'POST', headers:{'Content-Type':'application/json', ...getAdminHeaders()}, body: JSON.stringify({ slug: currentSlug, section_key: 'lifestyle', title: 'Lifestyle', image_url: document.getElementById('lifeImage').value, content: { headline: document.getElementById('lifeHeadline').value, sub: document.getElementById('lifeSub').value, align: document.getElementById('lifeAlign').value, color: document.getElementById('lifeColor').value, enabled: document.getElementById('lifeEnabled').value==='true' } }) });
    await fetch('/api/admin/sections', { method:'POST', headers:{'Content-Type':'application/json', ...getAdminHeaders()}, body: JSON.stringify({ slug: currentSlug, section_key: 'quality', title: document.getElementById('qualTitle').value, image_url: document.getElementById('qualImage').value, content: { description_html: document.getElementById('qualDesc').value, points: currentQualityPoints, enabled: document.getElementById('qualEnabled').value==='true' } }) });
  }, 500);
});

let currentQualityPoints = [];
function renderQualityPoints(points) {
  currentQualityPoints = points;
  const wrap = document.getElementById('qualityPoints'); wrap.innerHTML = '';
  points.forEach((p, idx) => {
    const row = document.createElement('div'); row.className = 'row'; row.innerHTML = `
      <div><input type="text" value="${p.icon || ''}"/></div>
      <div><input type="text" value="${p.text || ''}"/></div>
      <div><button class="btn danger">Supprimer</button></div>`;
    row.querySelector('.btn.danger').onclick = () => { points.splice(idx,1); renderQualityPoints(points); };
    wrap.appendChild(row);
  });
}
document.getElementById('addQualityPoint').onclick = () => {
  currentQualityPoints.push({icon: document.getElementById('qpIcon').value, text: document.getElementById('qpText').value});
  renderQualityPoints(currentQualityPoints);
};

// Détails: annotations
let annotations = [];
function renderAnnotations(list) {
  annotations = list;
  const wrap = document.getElementById('annotations'); wrap.innerHTML = '';
  list.forEach((a, i) => {
    const row = document.createElement('div'); row.className = 'row'; row.innerHTML = `
      <div><input type="text" value="${a.title || ''}" /></div>
      <div><input type="text" value="${a.desc || ''}" /></div>
      <div><input type="number" value="${a.x || 0}" /></div>
      <div><input type="number" value="${a.y || 0}" /></div>
      <div><button class="btn danger">Supprimer</button></div>`;
    row.querySelector('.btn.danger').onclick = () => { annotations.splice(i,1); renderAnnotations(annotations); saveDetails(); };
    wrap.appendChild(row);
  });
}
document.getElementById('addAnnotation').onclick = () => { annotations.push({ title:'', desc:'', x:0, y:0 }); renderAnnotations(annotations); saveDetails(); };

function setupDetailsCanvas() {
  const canvas = document.getElementById('detailsCanvas');
  canvas.onclick = e => {
    const rect = canvas.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    annotations.push({ title:'', desc:'', x, y });
    renderAnnotations(annotations);
    saveDetails();
  };
}
async function saveDetails() {
  await fetch('/api/admin/sections', { method:'POST', headers:{'Content-Type':'application/json', ...getAdminHeaders()}, body: JSON.stringify({ slug: currentSlug, section_key: 'details', title: 'Les Détails', image_url: document.getElementById('detailsImage').value, content: { annotations, enabled: document.getElementById('detailsEnabled').value==='true' } }) });
}

// Avis
async function loadReviews(slug) {
  const res = await fetch(`/api/admin/reviews?slug=${encodeURIComponent(slug)}`, { headers: { ...getAdminHeaders() } });
  const json = await res.json();
  const wrap = document.getElementById('reviewsList'); wrap.innerHTML = '';
  if (json.ok) {
    wrap.innerHTML = json.data.map(r => `
      <div class="card">
        <strong>${r.reviewer_name}</strong> — ${r.rating}★ — ${r.date}
        <div>${r.comment}</div>
        <div class="row">
          <button class="btn ${r.approved ? 'success' : ''}" onclick="moderateReview(${r.id}, true)">Approuver</button>
          <button class="btn danger" onclick="moderateReview(${r.id}, false)">Rejeter</button>
        </div>
      </div>
    `).join('');
  }
}
async function moderateReview(id, approved) {
  await fetch('/api/admin/review/moderate', { method:'POST', headers:{'Content-Type':'application/json', ...getAdminHeaders()}, body: JSON.stringify({ id, approved }) });
  if (currentSlug) loadReviews(currentSlug);
}
document.getElementById('addReview').onclick = async () => {
  const payload = { slug: currentSlug, name: document.getElementById('revName').value, rating: parseInt(document.getElementById('revRating').value), comment: document.getElementById('revComment').value, date: document.getElementById('revDate').value, avatar_url: document.getElementById('revAvatar').value || null, approved: document.getElementById('revApproved').value==='true' };
  const res = await fetch('/api/admin/review', { method:'POST', headers:{'Content-Type':'application/json', ...getAdminHeaders()}, body: JSON.stringify(payload) });
  const json = await res.json();
  if (json.ok) { loadReviews(currentSlug); saveStatus.textContent='Avis ajouté ✔️'; saveStatus.className='status ok'; } else { saveStatus.textContent='Erreur avis'; saveStatus.className='status err'; }
};

// Aperçu / Publier / Supprimer / Dupliquer (hooks)
document.getElementById('actionPreview').onclick = () => alert('Aperçu rapide à implémenter (modal) – on peut afficher le rendu avec les données courantes.');
document.getElementById('actionPublish').onclick = () => alert('Mise en ligne: change published=true et rafraîchit.');
document.getElementById('actionDelete').onclick = () => confirm('Supprimer ce produit ? (à implémenter côté API)');
document.getElementById('actionDuplicate').onclick = () => alert('Dupliquer: cloner les sections + créer nouveau slug (à implémenter côté API).');

// Utils
function debounce(fn, ms) { let t; return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); }; }
</script>
</body>
</html>
