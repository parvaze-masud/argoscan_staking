// Copyright 2017-2024 @polkadot/apps authors & contributors
// SPDX-License-Identifier: Apache-2.0


import React, { useState } from 'react';

// import { Button, styled } from '@polkadot/react-components';
import { styled } from '@polkadot/react-components';

import {useApi } from '@polkadot/react-hooks';

import ChainInfoLogo from './ChainLogo.js';
import Dialog from './Dialog.js';
import { Link } from 'react-router-dom';
import Navigation from './Navigation.js';


interface Props {
  className?: string;
}



function Menu ({ className = '' }: Props): React.ReactElement<Props> {
  const apiProps = useApi();

  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const openDialog = () => {
    setIsDialogOpen(true);
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
  };

  // const [buttonColor, setButtonColor] = useState('#C0C0C0');

  const [buttonColor1, setButtonColor1] = useState('#C0C0C0');
  const [homeUrl, setHomeUrl] = useState('/');
  const handleClick1 = () => {
    setButtonColor1('#d33079'); // Change to your desired color
    setButtonColor2('#C0C0C0');
    setButtonColor3('#C0C0C0');
    setButtonColor4('#C0C0C0');
    setHomeUrl('/#/staking');
    setButtonColor5('#C0C0C0');
    setButtonColor6('#C0C0C0');

  };

  const [buttonColor2, setButtonColor2] = useState('#C0C0C0');
  const handleClick2 = () => {
    setButtonColor2('#d33079'); // Change to your desired color
    setButtonColor1('#C0C0C0');
    setButtonColor3('#C0C0C0');
    setButtonColor4('#C0C0C0');
    setButtonColor5('#C0C0C0');
    setButtonColor6('#C0C0C0');

  };

  const [buttonColor3, setButtonColor3] = useState('#C0C0C0');
  const handleClick3 = () => {
    setButtonColor3('#d33079'); // Change to your desired color
    setButtonColor1('#C0C0C0');
    setButtonColor2('#C0C0C0');
    setButtonColor4('#C0C0C0');
    setButtonColor5('#C0C0C0');
    setButtonColor6('#C0C0C0');


  };

  const [buttonColor4, setButtonColor4] = useState('#C0C0C0');
  const handleClick4 = () => {
    setButtonColor4('#d33079')
    setButtonColor3('#C0C0C0'); // Change to your desired color
    setButtonColor1('#C0C0C0');
    setButtonColor2('#C0C0C0');
    setButtonColor5('#C0C0C0');
    setButtonColor5('#C0C0C0');
    setButtonColor6('#C0C0C0');

  };

  const [buttonColor5, setButtonColor5] = useState('#C0C0C0');
  const handleClick5 = () => {
    setButtonColor5('#d33079');
    setButtonColor4('#C0C0C0');
    setButtonColor3('#C0C0C0'); // Change to your desired color
    setButtonColor1('#C0C0C0');
    setButtonColor2('#C0C0C0');
    setButtonColor6('#C0C0C0');
  };

  const [buttonColor6, setButtonColor6] = useState('#C0C0C0');
  const handleClick6 = () => {
    setButtonColor6('#d33079');
    setButtonColor5('#C0C0C0');
    setButtonColor4('#C0C0C0');
    setButtonColor3('#C0C0C0'); // Change to your desired color
    setButtonColor1('#C0C0C0');
    setButtonColor2('#C0C0C0');
  };

  // useEffect(()=>{
  //   handleClick1()
  // },[])


  return (
    <div className='fixed top-0 left-0 right-0 z-50'>
      {/* <StyledDiv className={`${className}${(!apiProps.isApiReady || !apiProps.isApiConnected) ? ' isLoading' : ''} highlight--bg `}> */}


        <Navigation/>


        <Dialog isOpen={isDialogOpen} onClose={closeDialog} />
        {/* </div> */}
      {/* </StyledDiv> */}
    </div>
  );
}

const StyledDiv = styled.div`
  width: 100%;
  padding: 0;
  z-index: 220;
  position: relative;
 
  .smallShow {
    display: none;
  }

  & .menuContainer {
    flex-direction: row;
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 0 1.5rem;
    width: 100%;
    max-width: var(--width-full);
    margin: 0 auto;
  }

  &.isLoading {
    background: #999 !important;

    .menuActive {
      // background: var(--bg-page);
      background: #efeeee !important;

    }

    &:before {
      filter: grayscale(1);
    }

    .menuItems {
      filter: grayscale(1);
    }
  }

  .menuSection {
    align-items: center;
    display: flex;
  }

  .menuActive {
    background: var(--bg-tabs);
    border-bottom: none;
    border-radius: 0.25rem 0.25rem 0 0;
    // color: var(--color-text);
    // color: white;
    padding: 1rem 1.5rem;
    margin: 0 1rem -1px;
    z-index: 1;

    .ui--Icon {
      margin-right: 0.5rem;
    }
  }

  .menuItems {
    flex: 1 1;
    list-style: none;
    margin: 0 1rem 0 0;
    padding: 0;

    > li {
      display: inline-block;
    }

    > li + li {
      margin-left: 0.375rem
    }
  }

  .ui--NodeInfo {
    align-self: center;
  }

  @media only screen and (max-width: 800px) {
    .groupHdr {
      padding: 0.857rem 0.75rem;
    }

    .smallShow {
      display: initial;
    }

    .smallHide {
      display: none;
    }

    .menuItems {
      margin-right: 0;

      > li + li {
        margin-left: 0.25rem;
      }
    }
  }
`;

export default React.memo(Menu);
