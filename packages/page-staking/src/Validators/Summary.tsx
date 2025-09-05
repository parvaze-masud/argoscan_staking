// Copyright 2017-2024 @polkadot/app-staking authors & contributors
// SPDX-License-Identifier: Apache-2.0

import type { DeriveStakingOverview } from '@polkadot/api-derive/types';
import type { SortedTargets } from '../types.js';

import React, { useState } from 'react';

import SummarySession from '@polkadot/app-explorer/SummarySession';
import { CardSummary, styled, SummaryBox } from '@polkadot/react-components';
import { formatNumber } from '@polkadot/util';

import { useTranslation } from '../translate.js';

interface Props {
  className?: string;
  nominators?: string[];
  stakingOverview?: DeriveStakingOverview;
  targets: SortedTargets;
}

function Summary ({ className = '', stakingOverview, targets: { counterForNominators, inflation: { idealStake, inflation, stakedFraction }, nominators, waitingIds } }: Props): React.ReactElement<Props> {
  const { t } = useTranslation();

  const percent = <span className='percent'>%</span>;


  const [isHovered, setIsHovered] = useState(false);

  const cardStyle = {
    backgroundColor: isHovered ? 'var(--box, #4b5563)' : 'var(--box, #343A46)',
    // transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
    // transform: isHovered ? 'translateX(-10px)' : 'translateX(0)',
    // boxShadow: isHovered ? '0 8px 16px rgba(0, 0, 0, 0.2)' : 'none',
  };
  return (
    <>
      {/* Validators waitng and active/nomijnators section */}
      <section className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
        {/* <div className="flex items-center p-8 shadow rounded-lg overflow-hidden bg-gradient-to-l from-gray-700 to-gray-800 bg-opacity-10">
          <div className="inline-flex flex-shrink-0 items-center justify-center h-16 w-16 text-blue-600 bg-blue-100 rounded-full mr-6">
            <svg aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-6 w-6">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <div>
          <CardSummary label={t('validators')}>
          {stakingOverview
            ? <>{formatNumber(stakingOverview.validators.length)}&nbsp;/&nbsp;{formatNumber(stakingOverview.validatorCount)}</>
            : <span className='--tmp'>999 / 999</span>
          }
        </CardSummary>
          </div>
        </div> */}

        {/* validators section */}
        <div className="flex items-center p-8 rounded-lg shadow-md cursor-pointer	" style={{ background:'var(--box, #343A46)'}}>
          <div className="inline-flex flex-shrink-0 items-center justify-center h-16 w-16 text-gray-500 bg-gray-100 hover:bg-gray-300 rounded-full mr-6">
            <svg aria-hidden="true" fill="#6b7280" viewBox="0 0 24 24" stroke="currentColor" className="h-6 w-6">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <div>
          <CardSummary label={t('validators')}>
          {stakingOverview
            ? <>{formatNumber(stakingOverview.validators.length)}&nbsp;/&nbsp;{formatNumber(stakingOverview.validatorCount)}</>
            : <span className='--tmp'>999 / 999</span>
          }
        </CardSummary>
          </div>
        </div>

        {/* waiting card section */}
        <div className="flex items-center p-8 rounded-lg shadow-md cursor-pointer" style={{ background:'var(--box, #343A46)'}}>
          <div className="inline-flex flex-shrink-0 items-center justify-center h-16 w-16 text-gray-500 bg-gray-100 hover:bg-gray-300 rounded-full mr-6">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" className='h-6 w-6' fill="#6b7280" ><path d="M32 0C14.3 0 0 14.3 0 32S14.3 64 32 64V75c0 42.4 16.9 83.1 46.9 113.1L146.7 256 78.9 323.9C48.9 353.9 32 394.6 32 437v11c-17.7 0-32 14.3-32 32s14.3 32 32 32H64 320h32c17.7 0 32-14.3 32-32s-14.3-32-32-32V437c0-42.4-16.9-83.1-46.9-113.1L237.3 256l67.9-67.9c30-30 46.9-70.7 46.9-113.1V64c17.7 0 32-14.3 32-32s-14.3-32-32-32H320 64 32zM288 437v11H96V437c0-25.5 10.1-49.9 28.1-67.9L192 301.3l67.9 67.9c18 18 28.1 42.4 28.1 67.9z"/></svg>
          </div>
          <div>
          <CardSummary
          
          label={t('waiting')}
        >
          {waitingIds
            ? formatNumber(waitingIds.length)
            : <span className='--tmp'>99</span>
          }
        </CardSummary>
          </div>
        </div>

        {/* active / nominators card section */}
        <div className="flex items-center p-8 rounded-lg shadow-md cursor-pointer" style={{ background:'var(--box, #343A46)'}}>
          <div className="inline-flex flex-shrink-0 items-center justify-center h-16 w-16 text-gray-500 bg-gray-100 hover:bg-gray-300 rounded-full mr-6">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="#6b7280" className='h-6 w-6'><path d="M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z"/></svg>
          </div>
          <div>
          <CardSummary
          
          label={
            counterForNominators
              ? t('active / nominators')
              : t('nominators')
          }
        >
          
          {nominators
            ? (
              <>
                {formatNumber(nominators.length)}
                {counterForNominators && (
                  <>&nbsp;/&nbsp;{formatNumber(counterForNominators)}</>
                )}
              </>
            )
            : <span className='--tmp'>999 / 999</span>
          }
        </CardSummary>
          </div>
        </div>

        {/* max validators card section */}
        <div className="flex items-center p-8 rounded-lg shadow-md cursor-pointer" style={{ background:'var(--box, #343A46)'}}>
          <div className="inline-flex flex-shrink-0 items-center justify-center h-16 w-16 text-gray-500 bg-gray-100 hover:bg-gray-300 rounded-full mr-6">
            <svg aria-hidden="true" fill="#6b7280" viewBox="0 0 24 24" stroke="currentColor" className="h-6 w-6">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <div>
          <CardSummary label={t('max validators')}>
          {stakingOverview
            ? <>{formatNumber(stakingOverview.validatorCount)}</>
            : <span className='--tmp'>999 / 999</span>
          }
        </CardSummary>
          </div>
        </div>


      </section>

      <section className="grid my-10 md:grid-cols-1 xl:grid-cols-2 gap-6">
        <div className=" flex justify-center items-center p-10 h-60 rounded-lg shadow-md cursor-pointer" 
        style={{ background:'var(--box, #343A46)'}}>
        {/* <div className=" flex justify-center items-center p-10 h-60 rounded-lg shadow-md"> */}
          
          <div className="inline-flex  flex-shrink-0 items-center justify-center h-24 w-24 text-gray-500 bg-gray-100 hover:bg-gray-300 rounded-full mr-6">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill='#6b7280' className='w-10 h-10'><path d="M192 64v64c0 17.7 14.3 32 32 32h64c17.7 0 32-14.3 32-32V64c0-17.7-14.3-32-32-32H224c-17.7 0-32 14.3-32 32zM82.7 207c-15.3 8.8-20.5 28.4-11.7 43.7l32 55.4c8.8 15.3 28.4 20.5 43.7 11.7l55.4-32c15.3-8.8 20.5-28.4 11.7-43.7l-32-55.4c-8.8-15.3-28.4-20.5-43.7-11.7L82.7 207zM288 192c-17.7 0-32 14.3-32 32v64c0 17.7 14.3 32 32 32h64c17.7 0 32-14.3 32-32V224c0-17.7-14.3-32-32-32H288zm64 160c-17.7 0-32 14.3-32 32v64c0 17.7 14.3 32 32 32h64c17.7 0 32-14.3 32-32V384c0-17.7-14.3-32-32-32H352zM160 384v64c0 17.7 14.3 32 32 32h64c17.7 0 32-14.3 32-32V384c0-17.7-14.3-32-32-32H192c-17.7 0-32 14.3-32 32zM32 352c-17.7 0-32 14.3-32 32v64c0 17.7 14.3 32 32 32H96c17.7 0 32-14.3 32-32V384c0-17.7-14.3-32-32-32H32z"/></svg>
          </div>

          <samp className='flex'>
            {(idealStake > 0) && Number.isFinite(idealStake) && (
              <CardSummary

                label={t('ideal staked')}
              >
                <>{(idealStake * 100).toFixed(1)}{percent}</>
              </CardSummary>
            )}
            {(stakedFraction > 0) && (
              <CardSummary

                label={t('staked')}
              >
                <>{(stakedFraction * 100).toFixed(1)}{percent}</>
              </CardSummary>
            )}
            {(inflation > 0) && Number.isFinite(inflation) && (
              <CardSummary

                label={t('inflation')}
              >
                <>{inflation.toFixed(1)}{percent}</>
              </CardSummary>
            )}
          </samp>


        </div>


        <div className="flex justify-center items-center p-10 h-60 rounded-lg cursor-pointer" style={{ background:'var(--box, #343A46)'}}>
          <div className="inline-flex flex-shrink-0 items-center justify-center h-24 w-24 text-gray-500 bg-gray-100 hover:bg-gray-300 rounded-full mr-6">
            <svg aria-hidden="true" fill="#6b7280" viewBox="0 0 24 24" stroke="currentColor" className="h-10 w-10">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>

          <SummarySession />

        </div>
      </section>
    </>
  );
}

const StyledSummaryBox = styled(SummaryBox)`
  .validator--Account-block-icon {
    display: inline-block;
    margin-right: 0.75rem;
    margin-top: -0.25rem;
    vertical-align: middle;
  }

  .validator--Summary-authors {
    .validator--Account-block-icon+.validator--Account-block-icon {
      margin-left: -1.5rem;
    }
  }

  // .percent {
  //   font-size: var(--font-percent-tiny);
  // }
  .percent {
    font-size: var(--font-percent-tiny);
  }
 
  
  
`;

export default React.memo(Summary);
