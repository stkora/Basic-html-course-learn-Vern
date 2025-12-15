var i = 0;
function timedOut(){
    i = i + 1;
    postMessage(i);
    sertTimeout("timedOut()",500);
}
timedOut();