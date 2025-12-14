let url = new URL('https://api.mapbox.com/search/geocode/v6/forward?');

// You need to define `place`, or possibly use a hardcoded value or a variable.
url.search = new URLSearchParams({
    
});

const query =(url='',options) => {

    let fetchURL = new URL(url);

    fetchURL.search = new URLSearchParams(
        options
    )
   
    return fetchURL;
}

module.exports = {
    query
}