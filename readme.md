# COMP 3512 – Assignment 3: Art Gallery API

## Overview

This project repository contains the source code for a Node.js API which serves information regarding **paintings**, **artists** and **galleries**.
Node.js and Express framework have been used to write the application server and routes respectively. The data has been loaded from JSON files into memory by the server when it boots up, and all the routes serve their responses in JSON format. Search based routes serve a JSON message if there is no data to be served.

## Built it with 

- **Node.js** - JavaScript runtime used for the server side
- **Express** – used to route (map URLs to the corresponding code logic)
- **Render** – hosting: https://assignment3-eihk.onrender.com

## API Endpoints

| API Endpoint | Description |
| --- | --- |
| `/api/paintings` | Get all paintings |
| `/api/painting/:id` | Get the single painting with the given id |
| `/api/painting/gallery/:id` | Get all paintings in the gallery with the given gallery id |
| `/api/painting/artist/:id` | Get all paintings by the artist with the given artist id |
| `/api/painting/year/:min/:max` | Get all paintings whose year of work is between min and max |
| `/api/painting/title/:text` | Get all paintings whose title contains the text (case insensitive) |
| `/api/artists` | Get all artists |
| `/api/artists/:country` | Get all artists from the given country (case insensitive) |
| `/api/artists/year/:country/:min/:max` | Get all artists from the given country born between min and max (case insensitive) |
| `/api/galleries` | Get all galleries |
| `/api/galleries/:country` | Get all galleries in the given country (case insensitive) |



## Project Files

| File | Description |
| --- | --- |
| `server.js` | Creates the Express app, defines all the routes, and starts listening for requests |
| `scripts/readArtists.js` | Module that reads `artists.json` into memory and exports it |
| `scripts/readGalleries.js` | Module that reads `galleries.json` into memory and exports it |
| `scripts/readPaintings.js` | Module that reads `paintings-nested.json` into memory and exports it |
| `data/` | The three JSON data files |

## Test Links

**Paintings**
- [/api/paintings](https://assignment3-eihk.onrender.com/api/paintings)
- [/api/painting/433](https://assignment3-eihk.onrender.com/api/painting/433)
- [/api/painting/sdfds](https://assignment3-eihk.onrender.com/api/painting/sdfds)
- [/api/painting/43374534856](https://assignment3-eihk.onrender.com/api/painting/43374534856)
- [/api/painting/gallery/7](https://assignment3-eihk.onrender.com/api/painting/gallery/7)
- [/api/painting/gallery/43374534856](https://assignment3-eihk.onrender.com/api/painting/gallery/43374534856)
- [/api/painting/artist/106](https://assignment3-eihk.onrender.com/api/painting/artist/106)
- [/api/painting/artist/43374534856](https://assignment3-eihk.onrender.com/api/painting/artist/43374534856)
- [/api/painting/year/1850/1900](https://assignment3-eihk.onrender.com/api/painting/year/1850/1900)
- [/api/painting/year/1900/1850](https://assignment3-eihk.onrender.com/api/painting/year/1900/1850)
- [/api/painting/year/2200/2400](https://assignment3-eihk.onrender.com/api/painting/year/2200/2400)
- [/api/painting/title/self](https://assignment3-eihk.onrender.com/api/painting/title/self)
- [/api/painting/title/dfjkghdfkgh](https://assignment3-eihk.onrender.com/api/painting/title/dfjkghdfkgh)

**Artists**
- [/api/artists](https://assignment3-eihk.onrender.com/api/artists)
- [/api/artists/Netherlands](https://assignment3-eihk.onrender.com/api/artists/Netherlands)
- [/api/artists/sdfjjsdf](https://assignment3-eihk.onrender.com/api/artists/sdfjjsdf)
- [/api/artists/year/France/1800/1900](https://assignment3-eihk.onrender.com/api/artists/year/France/1800/1900)
- [/api/artists/year/dsfdskj/1800/1900](https://assignment3-eihk.onrender.com/api/artists/year/dsfdskj/1800/1900)
- [/api/artists/year/France/1900/1700](https://assignment3-eihk.onrender.com/api/artists/year/France/1900/1700)

**Galleries**
- [/api/galleries](https://assignment3-eihk.onrender.com/api/galleries)
- [/api/galleries/france](https://assignment3-eihk.onrender.com/api/galleries/france)
- [/api/galleries/kcvhvxchbkcj](https://assignment3-eihk.onrender.com/api/galleries/kcvhvxchbkcj)