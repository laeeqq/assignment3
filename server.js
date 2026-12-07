const express = require("express");
const app = express();

const artists = require("./scripts/readArtists.js");
const galleries = require("./scripts/readGalleries.js");

app.get("/api/artists", (req, resp) => {
    resp.json(artists);
});

app.get("/api/artists/:country", (req, resp) => {
    const country = req.params.country.toLowerCase();
    const matches = artists.filter(artist => artist.Nationality.toLowerCase() === country);   

    if(matches.length > 0){
        resp.json(matches);
    }else{
        resp.json({ message: "no artists found for country " + req.params.country });
    }
    
});

app.get("/api/galleries", (req, resp) => {
    resp.json(galleries);
   
});

app.get("/api/galleries/:country", (req, resp) => {
    const country = req.params.country.toLowerCase();
    const matches = galleries.filter(gallery => gallery.GalleryCountry.toLowerCase() === country);
    
    if(matches.length > 0){
        resp.json(matches);
    }else{
        resp.json({ message: "no galleries found for country " + req.params.country });
    }
});

app.listen(8080, () => {
    console.log("listening for requests on port 8080");
});