console.log("INJECT FUNCIONANDO");

const originalPlay = HTMLMediaElement.prototype.play;

HTMLMediaElement.prototype.play = async function () {

    console.log("MIDIA TOCANDO");
    console.log(this);

    console.log("SRC:");
    console.log(this.src);

    window.postMessage({
        type: "WA_AUDIO",
        src: this.src
    }, "*");

    return originalPlay.apply(this, arguments);
};