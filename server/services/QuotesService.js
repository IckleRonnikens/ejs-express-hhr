const fs = require('fs'); 
const util = require('util');


const readFile = util.promisify(fs.readFile)

class QuotesService {
    constructor(datafile){

        this.datafile = datafile;
    }
    async getData(){
        const data = await readFile(this.datafile, 'utf8');
        if(!data) {
            return [];
        }
        return JSON.parse(data).quotes;
    }

    async getList(){
        const data = await this.getData();
        return data.map((quotes) => {
            return {};
        });
    }


}

module.exports = QuotesService;