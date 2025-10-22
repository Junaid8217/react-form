import React, { useContext } from 'react';
import { AssetContext } from './FamilyTree';

const Sister = () => {

    const newAsset = useContext(AssetContext)

    return (
        <div>
            <h4>Sister</h4>
            <p>New Asset: {newAsset}</p>
        </div>
    );
};

export default Sister;