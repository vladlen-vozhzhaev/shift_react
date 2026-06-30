/*import React from 'react';
class Hello extends React.Component{
    render() {
        return <h1>Hello world!</h1>
    }
}*/

let counter = 0;
function Hello({a,b}){
    counter++;
    return (
            <>
                {counter}
            </>
        )
}


/*const Hello = ()=>{
    return <h1>Hello world!</h1>
}*/

/*const Hello = ()=><h1>Hello world!</h1>*/

export default Hello;
