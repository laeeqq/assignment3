//import express
const express = require("express");
const app = express();

//read data from scripts
const artists = require("./scripts/readArtists.js");
const galleries = require("./scripts/readGalleries.js");
const paintings = require("./scripts/readPaintings.js");

//get all artists
app.get("/api/artists", (req, resp) => {
    resp.json(artists);
});

//get artists by country
app.get("/api/artists/:country", (req, resp) => {
    const country = req.params.country.toLowerCase();
    const matches = artists.filter(artist => artist.Nationality.toLowerCase() === country);   

    if(matches.length > 0){
        resp.json(matches);
    }else{
        resp.json({ message: "no artists found for country " + req.params.country });
    }
    
});

//get all galleries
app.get("/api/galleries", (req, resp) => {
    resp.json(galleries);
   
});

//get galleries by country
app.get("/api/galleries/:country", (req, resp) => {
    const country = req.params.country.toLowerCase();
    const matches = galleries.filter(gallery => gallery.GalleryCountry.toLowerCase() === country);
    
    if(matches.length > 0){
        resp.json(matches);
    }else{
        resp.json({ message: "no galleries found for country " + req.params.country });
    }
});

//get all paintings
app.get("/api/paintings", (req, resp) => {
    resp.json(paintings);
});

//get painting by id
app.get("/api/painting/:id",(req,resp)=>{
    const match = paintings.find(painting =>painting.paintingID == req.params.id);

    if (match) {
        resp.json(match);
    } else {
        resp.json({ message: "no painting found for id " + req.params.id });
    }

});

//get paintings by artist id
app.get("/api/painting/artist/:id", (req, resp) => {
    const matches = paintings.filter(painting => painting.artist.artistID == req.params.id);

    if (matches.length > 0) {
        resp.json(matches);
    } else {
        resp.json({ message: "no paintings found for artist id " + req.params.id });
    }
});

//get paintings by gallery id
app.get("/api/painting/gallery/:id", (req, resp) => {
    const match = paintings.filter(painting => painting.gallery.galleryID == req.params.id);

    if (match.length > 0) {
        resp.json(match);
    } else {
        resp.json({ message: "no paintings found for gallery id " + req.params.id });
    }
});

//get paintings between two dates

app.get("/api/painting/year/:min/:max", (req, resp) => {

    const min = Number(req.params.min);
    const max = Number(req.params.max);

    if(min > max){
        resp.json({message: "min year has to be less than max year"});
        return;
    }
    
    const matches = paintings.filter(painting => painting.yearOfWork >= min && painting.yearOfWork <= max);

    if (matches.length > 0) {
        resp.json(matches);
    } else {
        resp.json({ message: "no paintings found between " + min + " and " + max });
    }
});

//get paintings whose title contains the text
app.get("/api/painting/title/:text", (req, resp) => {
    const text = req.params.text.toLowerCase();
    const matches = paintings.filter(painting => painting.title.toLowerCase().includes(text));

    if (matches.length > 0) {
        resp.json(matches);
    } else {
        resp.json({ message: "no paintings found with title containing " + req.params.text });
    }
});

//get artists from a country born between two years
app.get("/api/artists/year/:country/:min/:max", (req, resp) => {
    const country = req.params.country.toLowerCase();
    const min = Number(req.params.min);
    const max = Number(req.params.max);

    if (min > max) {
        resp.json({ message: "min year has to be less than max year" });
        return;
    }

    const matches = artists.filter(artist =>
        artist.Nationality.toLowerCase() === country &&
        artist.YearOfBirth >= min &&
        artist.YearOfBirth <= max);

    if (matches.length > 0) {
        resp.json(matches);
    } else {
        resp.json({ message: "no artists from " + req.params.country + " born between " + min + " and " + max });
    }
});




//start server
const port = process.env.PORT || 8080;
app.listen(port, () => {
    console.log("listening for requests on port " + port);
});