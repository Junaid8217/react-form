import React, { useContext } from 'react';
import { AssetContext } from './FamilyTree';

const Special = ({asset}) => {

    const newAsset = useContext(AssetContext)

    console.log('new asset', newAsset)

    return (
        <div>
            <h5>Special</h5>
            <p>Asset: {asset}</p>
            <p>New Asseet: {newAsset}</p>
        </div>
    );
};

export default Special;