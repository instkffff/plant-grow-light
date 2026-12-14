import { parse } from "csv-parse";

function confParser(csv) {
    return new Promise((resolve, reject) => {
        parse(csv, { columns: true, skip_empty_lines: true }, (err, records) => {
            if (err) {
                reject(err);
                return;
            }
            resolve(records);
        });
    });
}

/* const csvSample = `
sel,tmark,r,b,w1,w2
1,0,0,0,0,0
2,10,100,100,50,50
3,5,200,150,200,200
4,20,250,200,100,100
5,10,200,200,150,150
`;

const result = await confParser(csvSample);

console.log(result); */

/* 
result sample
[
  { sel: '1', tmark: '0', r: '0', b: '0', w1: '0', w2: '0' },
  { sel: '2', tmark: '10', r: '100', b: '100', w1: '50', w2: '50' },
  { sel: '3', tmark: '5', r: '200', b: '150', w1: '200', w2: '200' },
  { sel: '4', tmark: '20', r: '250', b: '200', w1: '100', w2: '100' },
  { sel: '5', tmark: '10', r: '200', b: '200', w1: '150', w2: '150' }
] 
*/

export { confParser };