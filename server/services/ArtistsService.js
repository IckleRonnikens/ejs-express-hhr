const fs = require('fs'); 
const util = require('util'); 

const readFile = util.promisify(fs.readFile)

class ArtistsService {
    constructor(datafile){

        this.datafile = datafile;
    }
    async getData(){
        const data = await readFile(this.datafile, 'utf8');
        if(!data) {
            return [];
        }
        return JSON.parse(data).artists;
    }

    async getNames(){
        const data = await this.getData();

        return data.map((artists) => {
            return {name:artists.name, shortname: artists.shortname};
        });
    }

    async getList(){
        const data = await this.getData();
        return data.map((artists) => {
            return {name:artists.name, shortname: artists.shortname, number: artists.number, title: artists.title, summary: artists.summary};
        });
    }

    async getListShort(){
        const data = await this.getData();
        return data.map((artists) => {
            return {name:artists.name, shortname: artists.shortname, number: artists.number, title: artists.title, summary: artists.summary};
        });
    }

    async getArtists(shortname){
        const data = await this.getData();
        const artists = data.find((artists)=> {
            return artists.shortname === shortname;
        });
        if(!artists) return null;
        
        return {
            name: artists.name,
            shortname: artists.shortname,
            number: artists.number,
            title: artists.title,
            summary: artists.summary,
            description: artists.description
        }
    }

    async getArtworksForArtists(shortname){
        const data = await this.getData();
        const artists = data.find((artists) => {
            return artists.shortname === shortname;
        });

        if(!artists || !artists.artworks) return null; 
        return artists.artworks; 
    }

    async getAllArtworks(){

        const data = await this.getData();
        const artworks = data.map((artists) => {
            return artists.artworks;
        });

        var allArtworks = [];

        artworks.forEach(function(element) {
            allArtworks.push(...element);
        });
        return allArtworks;
    }
}
module.exports = ArtistsService;