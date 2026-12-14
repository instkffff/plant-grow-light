import { Bset } from '../actor/Bset.js';
import { Rset } from '../actor/Rset.js';
import { W1set } from '../actor/W1set.js';
import { W2set } from '../actor/W2set.js';


import { Kswitch } from '../actor/Kswitch.js';


/* 

bridge and read message
{
    "func": "read",
    "node": "PLANT",
    "group": "G11",
    "tag": "Y",
    "value": 100
}

write message
{
    "func": "write",
    "node": "PLANT",
    "group": "G11",
    "tag": "Y",
    "value": 2000
}

updateValue('System1', 'valve1', 'windSet', 0);

*/


/* 
const GT = ['ID', 'MODE', 'K', 'R', 'B', 'W', 'TIMESTAMP']
*/

function bridge(message) {
    switch (message['tag']) {
        case 'ID':
            console.log('ID:', message.value);
            break;
        case 'MODE':
            console.log('MODE:', message.value);
            break;
        case 'K':
            console.log('K:', message.value);
            Kswitch(message);
            break;
        case 'R':
            console.log('R:', message.value);
            Rset(message);
            break;
        case 'B':
            console.log('B:', message.value);
            Bset(message);
            break;
        case 'W1':
            console.log('W1:', message.value);
            W1set(message);
            break;
        case 'W2':
            console.log('W2:', message.value);
            W2set(message);
            break;
        default:
            console.log('default');
            break;
    }
}

export { bridge };