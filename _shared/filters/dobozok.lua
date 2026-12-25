--[[
dobozok.lua -- egységes, arculatos kiemelődobozok minden kimeneti formátumra
(a PE nyílt tankönyvsorozat közös szűrője).

Markdownban:
  ::: {.eset eset="A" title="ReaktorVéd: mi a csúcsesemény?"}
  szöveg ...
  :::

Típusok: cel, fogalom, eset, pelda, kitekintes, hiba, onell, projekt, prompt,
         osszefoglalo, forras, labor, baleset, eszkoz, pydemo (Python-kód), kartya (nyitókártya), demo (beágyazott alkalmazás).

Nyitókártya:
  ::: {.kartya kartya="K04" title="Ugyanazok az adatok, másik győztes" demo="h08-ertekelo#K04"}
  Apró helyzet ...
  **A lényeg:** ...
  **Kérdés:** ...
  :::
  (statusz="valós" esetén nem jelenik meg a „Szemléltető, kitalált helyzet” címke.)
Beágyazott demó (a kézikönyvben):
  ::: {.demo app="h08-ertekelo" nezet="K04" magassag="980" title="..."}
  Rövid feladat a kipróbáláshoz.
  :::
Az önellenőrző dobozban egy {.megoldas} blokk HTML-ben lenyitható, PDF-ben
kisebb betűvel, a kérdések után jelenik meg.
]]

local alapcim = {
  cel = "Tanulási eredmények",
  fogalom = "Fogalom",
  eset = "Futó eset",
  pelda = "Kidolgozott példa",
  kitekintes = "Kitekintés",
  hiba = "Gyakori buktató",
  onell = "Önellenőrzés",
  projekt = "Projektlépés",
  prompt = "Mintaprompt",
  osszefoglalo = "Összefoglalás",
  forras = "Továbbolvasás",
  labor = "Gyakorlat",
  baleset = "Esettanulmány egy balesetből",
  eszkoz = "Eszközök a témához",
  pydemo = "Python-demó",
  helyzet = "Döntés közben",
}

local sorrend = { "cel", "fogalom", "eset", "pelda", "kitekintes", "hiba", "onell",
  "projekt", "prompt", "osszefoglalo", "forras", "labor", "baleset", "eszkoz", "pydemo", "helyzet" }

-- a könyvenkénti beállítások (_quarto.yml): pe-gyakorlat-web, pe-demo-relativ
local GYWEB = "https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/"
local DEMOREL = "../../gyakorlat/alkalmazasok/"

local function latex_escape(s)
  s = s:gsub("\\", "\\textbackslash{}")
  s = s:gsub("([%%#&_%$])", "\\%1")
  s = s:gsub("~", "\\textasciitilde{}")
  return s
end

local function html_escape(s)
  return (s:gsub("&", "&amp;"):gsub("<", "&lt;"):gsub(">", "&gt;"))
end

local function is_latex() return quarto.doc.is_format("latex") end
local function is_html() return quarto.doc.is_format("html") end

local function megoldas(el, cimke, kornyezet, osztaly)
  cimke = cimke or "Megoldás"
  kornyezet = kornyezet or "pemegoldas"
  osztaly = osztaly or "megoldas"
  if is_latex() then
    local b = { pandoc.RawBlock("latex", "\\begin{" .. kornyezet .. "}") }
    for _, x in ipairs(el.content) do table.insert(b, x) end
    table.insert(b, pandoc.RawBlock("latex", "\\end{" .. kornyezet .. "}"))
    return b
  elseif is_html() then
    local b = { pandoc.RawBlock("html", '<details class="' .. osztaly .. '"><summary>' .. cimke .. '</summary>') }
    for _, x in ipairs(el.content) do table.insert(b, x) end
    table.insert(b, pandoc.RawBlock("html", "</details>"))
    return b
  else
    local b = { pandoc.Para({ pandoc.Strong({ pandoc.Str(cimke) }) }) }
    for _, x in ipairs(el.content) do table.insert(b, x) end
    return { pandoc.Div(b, pandoc.Attr("", { osztaly })) }
  end
end

local function belso(el)
  return pandoc.walk_block(el, { Div = function(d)
    if d.classes:includes("megoldas") then return megoldas(d) end
    if d.classes:includes("ertelmezes") then
      return megoldas(d, "Az eredmény értelmezése", "peertelmezes", "megoldas ertelmezes")
    end
  end })
end

local function stringify(x) return pandoc.utils.stringify(x) end

local function demo_url(app, nezet, relativ)
  local base = relativ and DEMOREL or (GYWEB .. "alkalmazasok/")
  local u = base .. app .. ".html"
  if nezet and nezet ~= "" then u = u .. "#" .. nezet end
  return u
end

local function kartya(el)
  local id = el.attributes["kartya"] or ""
  local title = el.attributes["title"] or ""
  local demo = el.attributes["demo"]
  local statusz = el.attributes["statusz"] or "kitalált"
  local nyito = id:sub(1, 1) == "F"
  local cimke = (statusz == "valós") and (nyito and "Valós történet, forrással" or "Valós helyzet, forrással") or "Szemléltető, kitalált helyzet"
  local app, nezet = nil, nil
  if demo then app, nezet = demo:match("^([^#]+)#?(.*)$") end
  if is_latex() then
    local b = { pandoc.RawBlock("latex", "\\begin{pekartya}{" .. (nyito and "{\\footnotesize\\color{peKiemelS}NYITÓTÖRTÉNET}\\\\[1pt]" or "") .. latex_escape(title) .. "}") }
    for _, x in ipairs(el.content) do table.insert(b, x) end
    local lab = "{\\footnotesize\\color{peSzurke}" .. cimke .. " \\textperiodcentered{} " .. id
    if app then lab = lab .. " \\textperiodcentered{} Próbáld ki: \\href{" .. demo_url(app, nezet, false) .. "}{" .. app .. "}" end
    lab = lab .. "}"
    table.insert(b, pandoc.RawBlock("latex", lab .. "\\end{pekartya}"))
    return b
  elseif is_html() then
    local b = { pandoc.RawBlock("html", '<div class="nyitokartya' .. (nyito and ' nyitotortenet' or '') .. '" id="kartya-' .. id .. '">' .. (nyito and '<div class="nk-felirat">Nyitótörténet</div>' or '') .. '<div class="nk-cim">' .. html_escape(title) .. '</div><div class="nk-tartalom">') }
    for _, x in ipairs(el.content) do table.insert(b, x) end
    local lab = '</div><div class="nk-lab"><span class="nk-statusz">' .. cimke .. '</span>'
    if app then lab = lab .. '<a class="nk-gomb" href="' .. demo_url(app, nezet, true) .. '" target="_blank" rel="noopener">Próbáld ki</a>' end
    lab = lab .. '</div></div>'
    table.insert(b, pandoc.RawBlock("html", lab))
    return b
  else
    local b = { pandoc.Para({ pandoc.Strong({ pandoc.Str(title) }) }) }
    for _, x in ipairs(el.content) do table.insert(b, x) end
    table.insert(b, pandoc.Para({ pandoc.Emph({ pandoc.Str(cimke) }) }))
    return { pandoc.Div(b, pandoc.Attr("", { "doboz", "doboz-kartya" })) }
  end
end

local function demo(el)
  local app = el.attributes["app"] or ""
  local nezet = el.attributes["nezet"] or ""
  local mag = el.attributes["magassag"] or "900"
  local title = el.attributes["title"] or "Próbáld ki"
  if is_html() then
    local src = demo_url(app, nezet, true)
    local b = { pandoc.RawBlock("html", '<div class="doboz doboz-demo"><div class="doboz-cim">' .. html_escape(title) .. '</div><div class="doboz-tartalom">') }
    for _, x in ipairs(el.content) do table.insert(b, x) end
    table.insert(b, pandoc.RawBlock("html", '</div><iframe class="beagyazott-demo" src="' .. src .. '" title="' .. html_escape(title) ..
      '" loading="lazy" style="width:100%;height:' .. mag .. 'px;border:1px solid #d8dee6;border-radius:4px;background:#fff"></iframe>' ..
      '<p class="demo-lab"><a href="' .. src .. '" target="_blank" rel="noopener">Megnyitás külön lapon</a></p></div>'))
    return b
  else
    local url = demo_url(app, nezet, false)
    local d = pandoc.Div(el.content, pandoc.Attr("", { "eszkoz" }, { title = title }))
    table.insert(d.content, pandoc.Para({ pandoc.Str("Az interaktív demó: "), pandoc.Link(pandoc.Str(url), url) }))
    return Div(d)
  end
end

-- Videó: ::: {.video yt="azonosító" title="Videó: ..." data-felirat="hu"} rövid szöveg YouTube-hivatkozással :::
-- A webes változatban beágyazott lejátszó (sütimentes youtube-nocookie cím), a PDF-ben és az EPUB-ban csak a doboz a hivatkozással.
local function video(el)
  local title = el.attributes["title"] or ""
  local felirat = el.attributes["data-felirat"] or el.attributes["felirat"]
  if is_latex() then
    local b = { pandoc.RawBlock("latex", "\\begin{pedoboz}{projekt}{" .. latex_escape(title) .. "}") }
    for _, x in ipairs(el.content) do table.insert(b, x) end
    table.insert(b, pandoc.RawBlock("latex", "\\end{pedoboz}"))
    return b
  end
  local b = { pandoc.RawBlock("html", '<div class="doboz doboz-video"><div class="doboz-cim">' .. html_escape(title) .. '</div><div class="doboz-tartalom">') }
  if not FORMAT:match("epub") then
    local src = "https://www.youtube-nocookie.com/embed/" .. el.attributes["yt"] .. "?rel=0"
    if felirat then src = src .. "&amp;hl=" .. felirat .. "&amp;cc_load_policy=1&amp;cc_lang_pref=" .. felirat end
    table.insert(b, pandoc.RawBlock("html", '<iframe class="video-keret" src="' .. src .. '" title="' .. html_escape(title) ..
      '" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>'))
  end
  for _, x in ipairs(el.content) do table.insert(b, x) end
  table.insert(b, pandoc.RawBlock("html", "</div></div>"))
  return b
end

function Div(el)
  if el.classes:includes("video") then return video(el) end
  if el.classes:includes("kartya") then return kartya(el) end
  if el.classes:includes("demo") then return demo(el) end
  if el.classes:includes("megoldas") then
    return megoldas(el)
  end
  if el.classes:includes("ertelmezes") then
    return megoldas(el, "Az eredmény értelmezése", "peertelmezes", "megoldas ertelmezes")
  end
  for _, tipus in ipairs(sorrend) do
    if el.classes:includes(tipus) then
      local cim = alapcim[tipus]
      local title = el.attributes["title"] or cim
      local eset = el.attributes["eset"]
      local kulcs = tipus
      if tipus == "eset" and eset then
        kulcs = "eset" .. eset
        if not el.attributes["title"] then title = "Futó eset " .. eset end
      end
      el = belso(el)
      local tartalom = el.content
      if is_latex() then
        -- dobozon belül nem lehet úszó objektum: az ábrák helyben ([H]) jelennek meg
        tartalom = pandoc.Blocks(tartalom):walk({
          Figure = function(f) f.attributes["fig-pos"] = "H"; return f end,
          Image = function(i) i.attributes["fig-pos"] = "H"; return i end })
        local b = { pandoc.RawBlock("latex",
          "\\begin{pedoboz}{" .. kulcs .. "}{" .. latex_escape(title) .. "}\\pefigurahelyben") }
        for _, x in ipairs(tartalom) do table.insert(b, x) end
        table.insert(b, pandoc.RawBlock("latex", "\\end{pedoboz}"))
        return b
      elseif is_html() then
        local b = { pandoc.RawBlock("html",
          '<div class="doboz doboz-' .. kulcs .. '"><div class="doboz-cim">' ..
          html_escape(title) .. '</div><div class="doboz-tartalom">') }
        for _, x in ipairs(tartalom) do table.insert(b, x) end
        table.insert(b, pandoc.RawBlock("html", "</div></div>"))
        return b
      else
        local b = { pandoc.Para({ pandoc.Strong({ pandoc.Str(title) }) }) }
        for _, x in ipairs(tartalom) do table.insert(b, x) end
        return { pandoc.Div(b, pandoc.Attr("", { "doboz", "doboz-" .. kulcs })) }
      end
    end
  end
end
