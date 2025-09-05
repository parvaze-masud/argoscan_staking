// Copyright 2017-2024 @polkadot/app-staking authors & contributors
// SPDX-License-Identifier: Apache-2.0

import type { Params } from './types.js';

import React from 'react';

import { CardSummary, SummaryBox } from '@polkadot/react-components';
import { formatNumber, isNumber } from '@polkadot/util';

import { useTranslation } from '../translate.js';

interface Props {
  className?: string;
  params: Params;
  poolCount?: number;
}

function Summary ({ className, params: { maxMembers, maxMembersPerPool, maxPools }, poolCount }: Props): React.ReactElement<Props> | null {
  const { t } = useTranslation();

  return (
    // <SummaryBox className={className}>
    //   <div className='flex items-center p-8 shadow-md rounded-lg' style={{ background:'rgb(45 41 45)'}}>
    //   <div className="inline-flex flex-shrink-0 items-center justify-center h-16 w-16 text-red-600 bg-pink-100 rounded-full mr-6">
    //       <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill='#db2777' className='h-6 w-6'><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512z"/></svg>
    //       </div>
    //   <CardSummary label={t('pools')}>
    //     {isNumber(poolCount) && (
    //       <>
    //         {formatNumber(poolCount)}
    //         {maxPools > 0 && (
    //           <>&nbsp;/&nbsp;{formatNumber(maxPools)}</>
    //         )}
    //       </>
    //     )}
    //   </CardSummary>
    //   </div>

      
    //   <section>
    //   <div className='flex items-center p-8 mx-4 shadow-md rounded-lg' style={{ background:'rgb(45 41 45)'}}>
    //   <div className="inline-flex flex-shrink-0 items-center justify-center h-16 w-16 text-red-600 bg-pink-100 rounded-full mr-6">
    //       <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill='#db2777' className='h-6 w-6'><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512z"/></svg>
    //       </div>
    //     {maxMembers > 0 && (
    //       <CardSummary label={t('max. members')}>
    //         {formatNumber(maxMembers)}
    //       </CardSummary>
    //     )}
    //   </div>
    //   <div className='flex items-center p-8 mx-4 shadow-md rounded-lg' style={{ background:'rgb(45 41 45)'}}>
    //   <div className="inline-flex flex-shrink-0 items-center justify-center h-16 w-16 text-red-600 bg-pink-100 rounded-full mr-6">
    //       <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill='#db2777' className='h-6 w-6'><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512z"/></svg>
    //       </div>
    //     {maxMembersPerPool > 0 && (
    //       <CardSummary label={t('max. members / pool')}>
    //         {formatNumber(maxMembersPerPool)}
    //       </CardSummary>
    //     )}
    //   </div>
    //   </section>
      
    // </SummaryBox>
    <section className="grid my-10 shadow-md rounded-lg md:grid-cols-1 xl:grid-cols-1 gap-6" style={{ background:'var(--box, #343A46)'}}>
        {/* <div className="flex items-center  bg-white shadow rounded-lg"> */}
          
          {/* <div className=' flex'> */}
          <section className="grid md:grid-cols-3 xl:grid-cols-3 gap-6" >
        <div className="flex items-center p-8  rounded-lg " >
          <div className="inline-flex flex-shrink-0 items-center justify-center h-16 w-16 text-gray-500 bg-gray-100 hover:bg-gray-300 cursor-pointer rounded-full mr-6">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill='#6b7280' className='h-6 w-6'><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512z"/></svg>
          </div>
          <div>
          <CardSummary label={('pools')}>
        {isNumber(poolCount) && (
          <>
            {formatNumber(poolCount)}
            {maxPools > 0 && (
              <>&nbsp;/&nbsp;{formatNumber(maxPools)}</>
            )}
          </>
        )}
      </CardSummary>
          </div>
        </div>
        <div className="flex items-center p-8  rounded-lg">
          <div className="inline-flex flex-shrink-0 items-center justify-center h-16 w-16 text-gray-500 bg-gray-100 hover:bg-gray-300 cursor-pointer rounded-full mr-6">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill='#6b7280' className='h-6 w-6'><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512z"/></svg>

          </div>
          <div>
          {maxMembers > 0 && (
          <CardSummary label={('max. members')}>
            {formatNumber(maxMembers)}
          </CardSummary>
        )}
          </div>
        </div>
        <div className="flex items-center p-8 rounded-lg">
          <div className="inline-flex flex-shrink-0 items-center justify-center h-16 w-16 text-gray-500 bg-gray-100 hover:bg-gray-300 cursor-pointer rounded-full mr-6">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill='#6b7280' className='h-6 w-6'><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512z"/></svg>
          </div>
          <div>
          {maxMembersPerPool > 0 && (
          <CardSummary label={('max. members / pool')}>
            {formatNumber(maxMembersPerPool)}
          </CardSummary>
        )}
          </div>
        </div>
      </section>
          {/* </div> */}
        {/* </div> */}
      </section>
  );
}

export default React.memo(Summary);
