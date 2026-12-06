const fs = require('fs'); 
const util = require('util'); 

const readFile = util.promisify(fs.readFile)

class WritersService {
    constructor(datafile){

        this.datafile = datafile;
    }
    async getData(){
        const data = await readFile(this.datafile, 'utf8');
        if(!data) {
            return [];
        }
        return JSON.parse(data).writers;
    }

    async getNames(){
        const data = await this.getData();

        return data.map((writers) => {
            return {name:writers.name, shortname: writers.shortname};
        });
    }

    async getList(){
        const data = await this.getData();
        return data.map((writers) => {
            return {name:writers.name, shortname: writers.shortname, title: writers.title, summary: writers.summary};
        });
    }

    async getListShort(){
        const data = await this.getData();
        return data.map((writers) => {
            return {name:writers.name, shortname: writers.shortname, title: writers.title, summary: writers.summary};
        });
    }

    async getWriters(shortname){
        const data = await this.getData();
        const writers = data.find((writers)=> {
            return writers.shortname === shortname;
        });
        if(!writers) return null;
        
        return {
            title: writers.title,
            name: writers.name,
            shortname: writers.shortname,
            description: writers.description, 
            summary: writers.summary
        }
    }

    async getBoxartForWriters(shortname){
        const data = await this.getData();
        const writers = data.find((writers) => {
            return writers.shortname === shortname;
        });

        if(!writers || !writers.boxart) return null; 
        return writers.boxart; 
    }

    async getAllBoxart(){

        const data = await this.getData();
        const boxarts = data.map((writers) => {
            return writers.boxart;
        });

        var allBoxart = [];

        boxarts.forEach(function(element) {
            allBoxart.push(...element);
        });
        return allBoxart;
    }
}
module.exports = WritersService;