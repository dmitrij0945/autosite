* { margin: 0; padding: 0; box-sizing: border-box; }

:root {
    --dark: #1a1d24;
    --dark-2: #2c313c;
    --accent: #ff6b00;
    --accent-dark: #e05e00;
    --accent-light: #fff3e6;
    --blue: #2563eb;
    --green: #16a34a;
    --purple: #7c3aed;
    --red: #dc2626;
    --text: #1f2328;
    --muted: #5a6270;
    --muted-light: #6b7280;
    --bg: #f5f6f8;
    --white: #ffffff;
    --border: #e5e7eb;
    --radius: 12px;
}

html { scroll-behavior: smooth; }

body {
    font-family: 'Segoe UI', Arial, sans-serif;
    color: var(--text);
    background: var(--bg);
    line-height: 1.5;
    font-size: 16px;
}

img { max-width: 100%; display: block; }
a { color: inherit; text-decoration: none; }

.skip-link {
    position: absolute; left: -9999px; top: 0;
    background: var(--accent); color: #fff;
    padding: 12px 20px; z-index: 1000; font-weight: 600;
}
.skip-link:focus { left: 0; }

:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; border-radius: 4px; }

.container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }

header { background: var(--dark); color: #fff; position: sticky; top: 0; z-index: 100; }
.header-inner { display: flex; align-items: center; justify-content: space-between; height: 70px; gap: 16px; }
.logo { font-size: 22px; font-weight: 700; }
.logo span { color: var(--accent); }
.main-nav ul { display: flex; list-style: none; gap: 20px; }
.main-nav a { font-size: 14px; transition: color 0.2s; padding: 4px 0; }
.main-nav a:hover, .main-nav a[aria-current="page"] { color: var(--accent); }
.header-right { display: flex; align-items: center; gap: 14px; }
.header-phone { font-weight: 600; font-size: 15px; white-space: nowrap; }
.header-phone small { display: block; font-weight: 400; font-size: 12px; color: #c9ced6; }
.cart-btn {
    background: var(--accent); color: #fff; border: none;
    padding: 10px 16px; border-radius: 8px; font-weight: 600;
    font-size: 14px; cursor: pointer; white-space: nowrap; transition: background 0.2s;
}
.cart-btn:hover { background: var(--accent-dark); }

.layout { display: grid; grid-template-columns: 240px 1fr; gap: 32px; padding: 32px 0; }
.side-nav {
    position: sticky; top: 90px; align-self: start;
    background: var(--white); border-radius: var(--radius);
    padding: 20px; box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}
.side-nav h2 { font-size: 16px; margin-bottom: 12px; }
.side-nav ul { list-style: none; }
.side-nav li { margin-bottom: 6px; }
.side-nav a {
    display: block; padding: 8px 10px; border-radius: 8px;
    font-size: 14px; color: var(--muted); transition: background 0.2s, color 0.2s;
}
.side-nav a:hover, .side-nav a:focus-visible { background: var(--accent-light); color: var(--accent-dark); }
.side-nav a.active { background: var(--accent-light); color: var(--accent-dark); font-weight: 600; }

.hero { background: linear-gradient(135deg, #1a1d24 0%, #2c313c 60%, #3d2a1a 100%); color: #fff; padding: 64px 0; }
.hero h1 { font-size: 38px; margin-bottom: 16px; max-width: 700px; }
.hero h1 span { color: var(--accent); }
.hero p { font-size: 18px; color: #c9ced6; margin-bottom: 24px; max-width: 600px; }
.btn {
    display: inline-block; background: var(--accent); color: #fff;
    padding: 14px 32px; border-radius: 8px; font-weight: 600; font-size: 16px;
    border: none; cursor: pointer; transition: background 0.2s;
}
.btn:hover { background: var(--accent-dark); }

section { padding: 40px 0; }
.section-title { font-size: 26px; margin-bottom: 24px; }

.search-section { background: var(--white); padding: 20px 0; border-bottom: 1px solid var(--border); }
.search-box { display: flex; gap: 12px; max-width: 700px; margin: 0 auto; }
.search-box input {
    flex: 1; padding: 12px 16px; border: 2px solid var(--border);
    border-radius: 8px; font-size: 15px; outline: none; transition: border-color 0.2s;
}
.search-box input:focus { border-color: var(--accent); }
.search-box button { padding: 12px 24px; }

.categories { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 20px; }
.category-card {
    border-radius: var(--radius); padding: 24px 16px; text-align: center;
    cursor: pointer; border: 2px solid transparent; user-select: none;
    transition: transform 0.2s, box-shadow 0.2s;
    color: #fff;
}
.category-card:hover { transform: translateY(-4px); box-shadow: 0 8px 20px rgba(0,0,0,0.15); }
.category-card.active { border-color: var(--accent); box-shadow: 0 4px 16px rgba(255,107,0,0.4); }
.category-card img { width: 56px; height: 56px; object-fit: contain; margin: 0 auto 12px; filter: brightness(0) invert(1); }
.category-card h3 { font-size: 15px; font-weight: 600; }

.cat-engine { background: linear-gradient(135deg, #2563eb, #1d4ed8); }
.cat-brakes { background: linear-gradient(135deg, #dc2626, #b91c1c); }
.cat-suspension { background: linear-gradient(135deg, #7c3aed, #5b21b6); }
.cat-electric { background: linear-gradient(135deg, #f59e0b, #d97706); }
.cat-tires { background: linear-gradient(135deg, #16a34a, #15803d); }
.cat-oils { background: linear-gradient(135deg, #0891b2, #0e7490); }

.products { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 24px; }
.product-card {
    background: var(--white); border-radius: var(--radius); overflow: hidden;
    box-shadow: 0 2px 8px rgba(0,0,0,0.05); display: flex; flex-direction: column;
    transition: box-shadow 0.2s, transform 0.2s; border: 1px solid var(--border);
}
.product-card:hover { box-shadow: 0 8px 20px rgba(0,0,0,0.1); transform: translateY(-2px); }
.product-image {
    height: 160px; background: #eef0f3; display: flex;
    align-items: center; justify-content: center; overflow: hidden;
}
.product-image img { width: 100%; height: 100%; object-fit: cover; }
.product-body { padding: 16px; display: flex; flex-direction: column; flex: 1; }
.product-brand { font-size: 12px; color: var(--muted-light); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px; }
.product-name { font-size: 15px; font-weight: 600; margin-bottom: 10px; }
.product-price { font-size: 20px; font-weight: 700; color: var(--accent-dark); margin-top: auto; margin-bottom: 12px; }
.product-btn {
    background: var(--dark); color: #fff; border: none; padding: 11px;
    border-radius: 8px; font-size: 14px; font-weight: 600; cursor: pointer; transition: background 0.2s;
}
.product-btn:hover { background: var(--accent); }
.no-results { grid-column: 1 / -1; text-align: center; padding: 40px 20px; color: var(--muted); font-size: 16px; display: none; }

.advantages-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 24px; }
.advantage {
    text-align: center; padding: 24px 20px; border-radius: var(--radius);
    background: var(--white); box-shadow: 0 2px 8px rgba(0,0,0,0.05);
    border-top: 4px solid var(--accent);
}
.advantage:nth-child(2) { border-top-color: var(--green); }
.advantage:nth-child(3) { border-top-color: var(--blue); }
.advantage:nth-child(4) { border-top-color: var(--purple); }
.advantage img { width: 48px; height: 48px; object-fit: contain; margin: 0 auto 12px; }
.advantage h3 { font-size: 17px; margin-bottom: 8px; }
.advantage p { font-size: 14px; color: var(--muted); }

.form-section { background: var(--white); border-radius: var(--radius); padding: 32px; box-shadow: 0 2px 8px rgba(0,0,0,0.05); }
.form-group { margin-bottom: 18px; }
.form-group label { display: block; font-size: 14px; font-weight: 600; margin-bottom: 6px; }
.form-group input, .form-group textarea, .form-group select {
    width: 100%; padding: 12px 14px; border: 2px solid var(--border);
    border-radius: 8px; font-size: 15px; font-family: inherit; outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
}
.form-group input:focus, .form-group textarea:focus, .form-group select:focus {
    border-color: var(--accent); box-shadow: 0 0 0 3px rgba(255,107,0,0.15);
}
.form-group textarea { min-height: 120px; resize: vertical; }
.form-hint { font-size: 13px; color: var(--muted); margin-top: 4px; }
.form-status { margin-top: 16px; padding: 12px 16px; border-radius: 8px; font-size: 14px; display: none; }
.form-status.success { display: block; background: #e8f5e9; color: #1b5e20; border: 1px solid #a5d6a7; }
.form-status.error { display: block; background: #ffebee; color: #b71c1c; border: 1px solid #ef9a9a; }

footer { background: var(--dark); color: #c9ced6; padding: 48px 0 24px; margin-top: 48px; }
.footer-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 32px; margin-bottom: 32px; }
footer h4 { color: #fff; font-size: 16px; margin-bottom: 14px; }
footer ul { list-style: none; }
footer li { margin-bottom: 8px; font-size: 14px; }
footer a:hover { color: var(--accent); }
.footer-bottom { border-top: 1px solid var(--dark-2); padding-top: 20px; text-align: center; font-size: 13px; color: #9aa0a6; }
.footer-bottom a { color: #c9ced6; text-decoration: underline; }
.footer-bottom a:hover { color: var(--accent); }

.cart-overlay {
    position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 200;
    opacity: 0; visibility: hidden; transition: opacity 0.25s, visibility 0.25s;
}
.cart-overlay.open { opacity: 1; visibility: visible; }
.cart-panel {
    position: fixed; top: 0; right: 0; width: 380px; max-width: 100%; height: 100%;
    background: #fff; z-index: 201; display: flex; flex-direction: column;
    transform: translateX(100%); transition: transform 0.3s ease;
    box-shadow: -8px 0 24px rgba(0,0,0,0.15);
}
.cart-panel.open { transform: translateX(0); }
.cart-header { display: flex; align-items: center; justify-content: space-between; padding: 20px; border-bottom: 1px solid var(--border); }
.cart-header h3 { font-size: 20px; }
.cart-close { background: none; border: none; font-size: 26px; cursor: pointer; color: var(--muted); line-height: 1; }
.cart-close:hover { color: var(--text); }
.cart-items { flex: 1; overflow-y: auto; padding: 16px 20px; }
.cart-empty { text-align: center; color: var(--muted); padding: 40px 20px; font-size: 15px; }
.cart-item { display: flex; align-items: center; gap: 12px; padding: 12px 0; border-bottom: 1px solid #f0f0f0; }
.cart-item-icon { width: 48px; height: 48px; background: #eef0f3; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 22px; flex-shrink: 0; }
.cart-item-info { flex: 1; min-width: 0; }
.cart-item-name { font-size: 14px; font-weight: 600; margin-bottom: 2px; }
.cart-item-price { font-size: 14px; color: var(--accent-dark); font-weight: 700; }
.cart-item-remove { background: none; border: none; color: var(--muted); font-size: 20px; cursor: pointer; padding: 4px 8px; }
.cart-item-remove:hover { color: var(--red); }
.cart-footer { padding: 20px; border-top: 1px solid var(--border); }
.cart-total { display: flex; justify-content: space-between; font-size: 18px; font-weight: 700; margin-bottom: 14px; }
.cart-total span:last-child { color: var(--accent-dark); }
.cart-checkout { width: 100%; padding: 14px; font-size: 16px; }
.cart-clear { width: 100%; background: none; border: 1px solid var(--border); color: var(--muted); padding: 10px; border-radius: 8px; margin-top: 10px; cursor: pointer; font-size: 14px; }
.cart-clear:hover { border-color: var(--red); color: var(--red); }

.drop-zone { border: 2px dashed var(--border); border-radius: var(--radius); padding: 24px; text-align: center; color: var(--muted); transition: border-color 0.2s, background 0.2s; background: var(--white); }
.drop-zone.drag-over { border-color: var(--accent); background: var(--accent-light); color: var(--accent-dark); }
.draggable-item { cursor: grab; padding: 10px 14px; border: 1px solid var(--border); border-radius: 8px; margin-bottom: 8px; background: #fff; font-size: 14px; display: flex; justify-content: space-between; align-items: center; }
.draggable-item:active { cursor: grabbing; }
.draggable-item.dragging { opacity: 0.5; }
.drag-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }

.table-wrap { overflow-x: auto; }
table { width: 100%; border-collapse: collapse; font-size: 14px; }
th, td { padding: 12px 14px; text-align: left; border-bottom: 1px solid var(--border); }
th { background: #f0f2f5; font-weight: 600; }
tr:hover td { background: #fafafa; }

@media (max-width: 900px) {
    .layout { grid-template-columns: 1fr; }
    .side-nav { position: static; }
    .side-nav ul { display: flex; flex-wrap: wrap; gap: 8px; }
    .side-nav li { margin-bottom: 0; }
}
@media (max-width: 768px) {
    .header-inner { height: auto; flex-direction: column; padding: 16px 0; gap: 12px; }
    .main-nav ul { gap: 14px; flex-wrap: wrap; justify-content: center; }
    .header-right { flex-direction: column; gap: 8px; }
    .hero h1 { font-size: 28px; }
    .search-box { flex-direction: column; }
    .form-section { padding: 20px; }
    .drag-grid { grid-template-columns: 1fr; }
}