import React from 'react';

function LeftSection({imageURL, productName, productDescription, tryDemo, learnMore, googlePlay, appStore}) {
    return ( 
        <div className='container'>
            <div className='row p-5 align-items-center'>
                <div className='col-4 p-5'>
                    <img src={imageURL} />
                </div>
                <div className='col-3 p-5'></div>
                <div className='col-5 p-5 mt-5'>
                    <h3>{productName}</h3>
                    <p>{productDescription}</p>
                    <div>
                        <a href={tryDemo} style={{textDecoration:"none"}}>Try Demo <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                        <a href={learnMore} style={{marginLeft: "50px", textDecoration:"none"}}>Learn More <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                    </div>
                    <div className='mt-4'>
                        <a href={googlePlay}><img src='media/images/google-play-badge.svg' /></a>
                        <a href={appStore} style={{marginLeft: "50px"}}><img src='media/images/appstore-badge.svg' /></a>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default LeftSection;