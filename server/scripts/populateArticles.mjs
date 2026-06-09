import { execSync } from "child_process";

// Fetch articles from Out of the Box RSS
async function fetchArticles() {
  try {
    const response = await fetch("https://outofthebox.pt/feed/", {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
    });

    if (!response.ok) {
      console.log(`Failed to fetch RSS: ${response.status}`);
      return [];
    }

    const text = await response.text();
    const articles = [];

    // Parse RSS items
    const itemRegex = /<item>([\s\S]*?)<\/item>/g;
    let match;

    while ((match = itemRegex.exec(text)) !== null) {
      const itemContent = match[1];

      // Extract fields
      const titleMatch = /<title><!\[CDATA\[([\s\S]*?)\]\]><\/title>|<title>([^<]+)<\/title>/.exec(itemContent);
      const title = titleMatch ? (titleMatch[1] || titleMatch[2]) : "";

      const descMatch = /<description><!\[CDATA\[([\s\S]*?)\]\]><\/description>|<description>([^<]+)<\/description>/.exec(itemContent);
      const description = descMatch ? (descMatch[1] || descMatch[2]) : "";

      const urlMatch = /<link>([^<]+)<\/link>/.exec(itemContent);
      const url = urlMatch ? urlMatch[1] : "";

      const pubDateMatch = /<pubDate>([^<]+)<\/pubDate>/.exec(itemContent);
      const publishedAt = pubDateMatch ? new Date(pubDateMatch[1]).toISOString() : new Date().toISOString();

      if (title && url) {
        const cleanExcerpt = description
          .replace(/<[^>]*>/g, "")
          .replace(/&nbsp;/g, " ")
          .replace(/&quot;/g, '"')
          .replace(/&amp;/g, "&")
          .substring(0, 300);

        articles.push({
          title: title.trim(),
          excerpt: cleanExcerpt.trim(),
          url: url.trim(),
          source: "Out of the Box",
          publishedAt,
          syncedAt: new Date().toISOString(),
        });
      }
    }

    return articles;
  } catch (error) {
    console.error("Error fetching articles:", error);
    return [];
  }
}

// Insert articles into database
async function insertArticles(articles) {
  if (articles.length === 0) {
    console.log("No articles to insert");
    return;
  }

  // Generate SQL INSERT statements
  const values = articles
    .map((article) => {
      const title = article.title.replace(/'/g, "''");
      const excerpt = article.excerpt.replace(/'/g, "''");
      const url = article.url.replace(/'/g, "''");
      return `('${title}', '${excerpt}', '${url}', '${article.source}', '${article.publishedAt}', '${article.syncedAt}')`;
    })
    .join(",");

  const sql = `INSERT INTO articles (title, excerpt, url, source, publishedAt, syncedAt) VALUES ${values} ON DUPLICATE KEY UPDATE title=VALUES(title), excerpt=VALUES(excerpt), syncedAt=VALUES(syncedAt);`;

  try {
    execSync(`mysql -u root -h 127.0.0.1 goncalo_nascimento_rodrigues -e "${sql.replace(/"/g, '\\"')}"`, {
      stdio: "inherit",
    });
    console.log(`Inserted ${articles.length} articles`);
  } catch (error) {
    console.error("Error inserting articles:", error);
  }
}

// Main
async function main() {
  console.log("Fetching articles from Out of the Box...");
  const articles = await fetchArticles();
  console.log(`Fetched ${articles.length} articles`);

  if (articles.length > 0) {
    console.log("Inserting articles into database...");
    await insertArticles(articles);
  }
}

main();
