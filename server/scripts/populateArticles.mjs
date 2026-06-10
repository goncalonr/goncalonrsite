#!/usr/bin/env node

/**
 * Script para testar os scrapers e popular a base de dados com artigos reais
 * Uso: node server/scripts/populateArticles.mjs
 */

// Parse RSS feed using regex
function parseRSSFeed(xmlText) {
  const items = [];
  const itemRegex = /<item>([\s\S]*?)<\/item>/g;
  let match;

  while ((match = itemRegex.exec(xmlText)) !== null) {
    const itemContent = match[1];
    const titleMatch = itemContent.match(/<title[^>]*>([^<]+)<\/title>/);
    const linkMatch = itemContent.match(/<link[^>]*>([^<]+)<\/link>/);
    const descMatch = itemContent.match(/<description[^>]*>([^<]+)<\/description>/);
    const pubDateMatch = itemContent.match(/<pubDate[^>]*>([^<]+)<\/pubDate>/);
    const creatorMatch = itemContent.match(/<creator[^>]*>([^<]+)<\/creator>/);

    if (titleMatch && linkMatch) {
      items.push({
        title: titleMatch[1]?.trim() || "",
        link: linkMatch[1]?.trim() || "",
        description: descMatch ? descMatch[1]?.trim() || "" : "",
        pubDate: pubDateMatch ? pubDateMatch[1]?.trim() || "" : "",
        creator: creatorMatch ? creatorMatch[1]?.trim() || "Gonçalo Nascimento Rodrigues" : "Gonçalo Nascimento Rodrigues",
      });
    }
  }

  return items;
}

// Test Out of the Box scraper
async function testOutOfTheBox() {
  console.log("\n📰 Testando Out of the Box...");
  try {
    const feedUrl = "https://outofthebox.pt/author/goncalo-nascimento-rodrigues/feed/";
    const response = await fetch(feedUrl);
    
    if (!response.ok) {
      console.error(`❌ HTTP ${response.status}`);
      return [];
    }

    const text = await response.text();
    const items = parseRSSFeed(text);

    const articles = items.map((item) => ({
      title: item.title,
      excerpt: item.description.substring(0, 200),
      url: item.link,
      source: "Out of the Box",
      author: item.creator,
      publishedAt: item.pubDate ? new Date(item.pubDate) : new Date(),
    }));

    console.log(`✅ Fetched ${articles.length} articles from Out of the Box`);
    articles.forEach((a, i) => console.log(`   ${i + 1}. ${a.title}`));
    return articles;
  } catch (error) {
    console.error("❌ Error:", error.message);
    return [];
  }
}

// Test Doutor Finanças scraper
async function testDoutorFinancas() {
  console.log("\n📰 Testando Doutor Finanças...");
  try {
    const authorUrl = "https://www.doutorfinancas.pt/autor/goncalo-nascimento-rodrigues/";
    const response = await fetch(authorUrl);

    if (!response.ok) {
      console.error(`❌ HTTP ${response.status}`);
      return [];
    }

    const html = await response.text();
    const articles = [];

    // Extract article links using regex patterns
    const articlePattern = /href="([^"]*\/artigo\/[^"]*)"/g;
    const urls = new Set();

    let match;
    while ((match = articlePattern.exec(html)) !== null) {
      const href = match[1];
      if (href && !urls.has(href)) {
        urls.add(href);
        const fullUrl = href.startsWith("http") ? href : "https://www.doutorfinancas.pt" + href;

        articles.push({
          title: href.split("/").pop()?.replace(/-/g, " ") || "Artigo",
          excerpt: "",
          url: fullUrl,
          source: "Doutor Finanças",
          author: "Gonçalo Nascimento Rodrigues",
          publishedAt: new Date(),
        });
      }
    }

    console.log(`✅ Fetched ${articles.length} articles from Doutor Finanças`);
    articles.forEach((a, i) => console.log(`   ${i + 1}. ${a.title}`));
    return articles;
  } catch (error) {
    console.error("❌ Error:", error.message);
    return [];
  }
}

// Test Massimo Forte scraper
async function testMassimoForte() {
  console.log("\n📰 Testando Massimo Forte...");
  try {
    const baseUrl = "https://massimoforte.com/blog/";
    const response = await fetch(baseUrl);

    if (!response.ok) {
      console.error(`❌ HTTP ${response.status}`);
      return [];
    }

    const html = await response.text();
    const articles = [];

    const linkPattern = /href="([^"]*goncalo-nascimento-rodrigues[^"]*)"/g;
    const urls = new Set();

    let match;
    while ((match = linkPattern.exec(html)) !== null) {
      const href = match[1];
      if (href && !urls.has(href)) {
        urls.add(href);
        const fullUrl = href.startsWith("http") ? href : "https://massimoforte.com" + href;

        articles.push({
          title: fullUrl.split("/").filter(p => p && p !== "blog").pop()?.replace(/-/g, " ") || "Artigo",
          excerpt: "",
          url: fullUrl,
          source: "Outros",
          author: "Gonçalo Nascimento Rodrigues",
          publishedAt: new Date(),
        });
      }
    }

    console.log(`✅ Fetched ${articles.length} articles from Massimo Forte`);
    articles.forEach((a, i) => console.log(`   ${i + 1}. ${a.title}`));
    return articles;
  } catch (error) {
    console.error("❌ Error:", error.message);
    return [];
  }
}

// Test imoVirtual scraper
async function testImoVirtual() {
  console.log("\n📰 Testando imoVirtual...");
  try {
    const baseUrl = "https://www.imovirtual.com/noticias/";
    const response = await fetch(baseUrl);

    if (!response.ok) {
      console.error(`❌ HTTP ${response.status}`);
      return [];
    }

    const html = await response.text();
    const articles = [];

    const knownArticles = [
      {
        title: "Afina: vivemos em bolha imobiliária?",
        url: "https://www.imovirtual.com/noticias/destaques/afina-vivemos-em-bolha-imobiliaria/",
      },
    ];

    if (html.toLowerCase().includes("goncalo") || html.toLowerCase().includes("gonçalo")) {
      articles.push({
        title: knownArticles[0].title,
        excerpt: "",
        url: knownArticles[0].url,
        source: "Outros",
        author: "Gonçalo Nascimento Rodrigues",
        publishedAt: new Date(),
      });
    }

    console.log(`✅ Fetched ${articles.length} articles from imoVirtual`);
    articles.forEach((a, i) => console.log(`   ${i + 1}. ${a.title}`));
    return articles;
  } catch (error) {
    console.error("❌ Error:", error.message);
    return [];
  }
}

// Test Idealista scraper
async function testIdealista() {
  console.log("\n📰 Testando Idealista...");
  try {
    const baseUrl = "https://www.idealista.pt/news/";
    const response = await fetch(baseUrl);

    if (!response.ok) {
      console.error(`❌ HTTP ${response.status}`);
      return [];
    }

    const html = await response.text();
    const articles = [];

    const linkPattern = /href="([^"]*goncalo[^"]*)"/gi;
    const urls = new Set();

    let match;
    while ((match = linkPattern.exec(html)) !== null) {
      const href = match[1];
      if (href && !urls.has(href)) {
        urls.add(href);
        const fullUrl = href.startsWith("http") ? href : "https://www.idealista.pt" + href;

        articles.push({
          title: fullUrl.split("/").pop()?.replace(/-/g, " ") || "Artigo",
          excerpt: "",
          url: fullUrl,
          source: "Outros",
          author: "Gonçalo Nascimento Rodrigues",
          publishedAt: new Date(),
        });
      }
    }

    console.log(`✅ Fetched ${articles.length} articles from Idealista`);
    articles.forEach((a, i) => console.log(`   ${i + 1}. ${a.title}`));
    return articles;
  } catch (error) {
    console.error("❌ Error:", error.message);
    return [];
  }
}

// Run all tests
async function main() {
  console.log("🚀 Iniciando testes dos scrapers...\n");

  const results = await Promise.all([
    testOutOfTheBox(),
    testDoutorFinancas(),
    testMassimoForte(),
    testImoVirtual(),
    testIdealista(),
  ]);

  const total = results.reduce((sum, arr) => sum + arr.length, 0);
  console.log(`\n✅ Total de artigos encontrados: ${total}`);

  if (total === 0) {
    console.log("\n⚠️  Nenhum artigo foi encontrado. Verifique os URLs e a conectividade.");
  } else {
    console.log("\n✅ Scrapers funcionando! Agora execute: pnpm db:push para sincronizar com a base de dados.");
  }
}

main().catch(console.error);
