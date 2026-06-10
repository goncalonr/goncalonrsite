# Project TODO

## Automated Article Synchronization

- [x] Create articles table in database schema (drizzle/schema.ts)
- [x] Create sync_jobs table for tracking sync history
- [x] Implement articles tRPC router with list and sync procedures
- [x] Create sync handler (/api/scheduled/sync-articles) for fetching articles
- [x] Update Articles page to fetch from database with filtering and pagination
- [x] Create Heartbeat setup script for daily cron job
- [x] Write vitest tests for articles schema and database integration
- [x] Verify all tests pass
- [x] Create setup documentation for Heartbeat cron job activation

## Website Features

- [x] Premium Consulting design (navy blue/gold)
- [x] 7 pages: Home, About, Services, Articles, Podcasts, Media, Contact
- [x] Professional photo on About page
- [x] Contact form with email integration (notifyOwner)
- [x] Navigation menu with all pages
- [x] Responsive design
- [x] Database integration (MySQL)
- [x] tRPC API setup
- [x] User authentication ready (Manus OAuth)
- [x] Articles page integrated with database (dynamic loading)

## Content & Personalization

- [x] LSE course mentioned in About page
- [x] Point Conception Capital experience
- [x] Advisor role clarified
- [x] Professional history corrected
- [x] Articles from Out of the Box integrated
- [x] Podcasts section with IA and Mais Valia
- [x] Media section with interviews and commentary
- [x] Updated Media page with correct video titles and descriptions
- [x] Added new media items (Remax, ISCTE, Rádio Renascença, Twinkloo)


## Recent Updates (Session 2)

- [x] Implement RSS scrapers for Out of the Box (author-specific feed)
- [x] Implement HTML parser for Doutor Finanças articles
- [x] Implement placeholder for other sources (Idealista, imoVirtual, Massimo Forte)
- [x] Refactor Articles page with proper filtering and pagination
- [x] Fix contact form error handling with proper validation messages
- [x] Remove Doutor Finanças from footer (user request)
- [x] Verify all tests pass (8 tests)


## Refactor Articles Page (Session 3)

- [x] Delete and recreate Articles page from scratch
- [x] Implement scrapers for Out of the Box (author-specific feed)
- [x] Implement scrapers for Doutor Finanças (author-specific)
- [x] Implement scrapers for Massimo Forte (massimoforte.com)
- [x] Implement scrapers for imoVirtual (imovirtual.com)
- [x] Implement scrapers for Idealista
- [x] Rebuild Articles page with 3 filter categories (Out of the Box, Doutor Finanças, Outros)
- [x] Clean database and remove old articles
- [x] Verify all tests pass (8 tests)


## Improve Article Scrapers (Session 4)

- [x] Install cheerio library for robust HTML parsing
- [x] Improve Out of the Box RSS scraper - WORKING (10 articles extracted)
- [x] Improve Doutor Finanças HTML scraper - PARTIAL (extracts navigation links, needs manual article list)
- [x] Improve Massimo Forte scraper - PARTIAL (needs manual article list)
- [x] Improve imoVirtual scraper - PARTIAL (needs manual article list)
- [x] Improve Idealista scraper - PARTIAL (needs manual article list)
- [x] Populate database with 10 real Out of the Box articles
- [x] Validate Articles page displays correctly with filters and pagination
- [x] All tests pass (8 tests)

## Final Status

- [x] Extracted 12 Doutor Finanças articles from author page
- [x] Inserted 22 total articles (10 Out of the Box + 12 Doutor Finanças)
- [x] Validated page displays correctly with all filters (Todos, Out of the Box, Doutor Finanças, Outros)
- [x] Tested pagination navigation (Anterior/Próxima buttons)
- [x] Corrected publication dates for all Out of the Box articles from RSS feed
- [x] All tests pass (8 tests)
- [x] Added 2 articles to Outros category (Massimo Forte + imoVirtual)
- [x] Added 6 articles from Idealista to Media page
- [x] Organized all media items chronologically (most recent first)
- [x] Website fully functional and ready for deployment
- [x] Corrected media source types (TV, Radio, Podcast, Article vs YouTube)
- [x] Verified both Articles and Media pages display correctly
- [ ] Publish website and activate Heartbeat cron job for daily sync (user action required)


## Portfolio Page (Session 5)

- [x] Create "Trabalhos Realizados" page with 6 service categories
- [x] Implement category filters with colored buttons
- [x] Add "Trabalhos Realizados" links to each service card in Serviços page
- [x] Test navigation and filtering functionality
- [x] Verify page displays correctly with sample projects
- [x] All tests pass (8 tests)
