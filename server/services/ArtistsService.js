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

    async getBoxartForArtists(shortname){
        const data = await this.getData();
        const artists = data.find((artists) => {
            return artists.shortname === shortname;
        });

        if(!artists || !artists.boxart) return null; 
        return artists.boxart; 
    }

    async getAllBoxart(){

        const data = await this.getData();
        const boxarts = data.map((artists) => {
            return artists.boxart;
        });

        var allBoxart = [];

        boxarts.forEach(function(element) {
            allBoxart.push(...element);
        });
        return allBoxart;
    }
}
module.exports = ArtistsService;