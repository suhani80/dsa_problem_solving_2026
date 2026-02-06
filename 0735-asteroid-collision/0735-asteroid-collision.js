/**
 * @param {number[]} asteroids
 * @return {number[]}
 */
var asteroidCollision = function(asteroids) {
    let stack=[];
    for(let curr of asteroids){
        let currAlive=true;
        while(currAlive && stack.length>0 && stack[stack.length-1]>0 && curr<0)
        {
            if(Math.abs(stack[stack.length-1])==Math.abs(curr))
            {
                 stack.pop();
                     currAlive=false;
            }
            else if(Math.abs(stack[stack.length-1])>Math.abs(curr)){
                 currAlive=false;
       
            }
            else{
                stack.pop();
            }

        }
        if(currAlive){
            stack.push(curr);
        }

    }
    return(stack);
    
};