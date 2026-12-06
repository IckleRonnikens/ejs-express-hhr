const fs = require('fs'); 
const util = require('util');


const readFile = util.promisify(fs.readFile)

class FanartService {
    constructor(datafile){

        this.datafile = datafile;
    }
    async getData(){
        const data = await readFile(this.datafile, 'utf8');
        if(!data) {
            return [];
        }
        return JSON.parse(data).fanart;
    }

    async getList(){
        const data = await this.getData();
        return data.map((fanart) => {
            return {};
        });
    }


}

module.exports = FanartService;