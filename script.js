let inp = document.getElementById('input');
let divv = document.getElementById('result');
let btn = document.getElementById('button');

const getFetch = async () => {
    let data = await fetch(`https://api.unsplash.com/search/photos?query=${inp.value}&client_id=KfpqKSLF1wwJencONCA3eHHwQge0_eE5StZNnsbJNuU`);
    let result = await data.json();

    RenderPhotos(result.results);
};

const RenderPhotos = (photos) => {
    

    photos.forEach(photo => {
        let img = document.createElement('img');
        img.src = photo.urls.small;    // URL картинки
        img.style.width = '50px';
        img.style.height = '50px';
        img.style.objectFit = 'cover';

        divv.appendChild(img);
    });
};


