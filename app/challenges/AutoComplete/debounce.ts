
const debounce = (callback: (...args: any) => any, interval: number) => {
    let timeoutId:any;
    return (...args: any) => {
        if(timeoutId){
            clearTimeout(timeoutId);
        }
        timeoutId = setTimeout(() => {callback(...args)}, interval);
    }
};

export default debounce;