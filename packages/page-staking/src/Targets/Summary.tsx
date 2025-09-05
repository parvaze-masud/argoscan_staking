// Copyright 2017-2024 @polkadot/app-staking authors & contributors
// SPDX-License-Identifier: Apache-2.0

import type { Option } from '@polkadot/types';
import type { Balance } from '@polkadot/types/interfaces';
import type { BN } from '@polkadot/util';

import React, { useMemo } from 'react';

import { CardSummary, styled, SummaryBox } from '@polkadot/react-components';
import { useApi, useCall } from '@polkadot/react-hooks';
import { FormatBalance } from '@polkadot/react-query';
import { BN_THREE, BN_TWO, BN_ZERO } from '@polkadot/util';

import { useTranslation } from '../translate.js';

interface Props {
  avgStaked?: BN;
  className?: string;
  lastEra?: BN;
  lowStaked?: BN;
  minNominated?: BN;
  minNominatorBond?: BN;
  numNominators?: number;
  numValidators?: number;
  stakedReturn: number;
  totalIssuance?: BN;
  totalStaked?: BN;
}

interface ProgressInfo {
  hideValue: true;
  isBlurred: boolean;
  total: BN;
  value: BN;
}

const OPT_REWARD = {
  transform: (optBalance: Option<Balance>) =>
    optBalance.unwrapOrDefault()
};

function getProgressInfo (value?: BN, total?: BN): ProgressInfo {
  return {
    hideValue: true,
    isBlurred: !(value && total),
    total: (value && total) ? total : BN_THREE,
    value: (value && total) ? value : BN_TWO
  };
}

function Summary ({ avgStaked, className, lastEra, lowStaked, minNominated, minNominatorBond, stakedReturn, totalIssuance, totalStaked }: Props): React.ReactElement<Props> {
  const { t } = useTranslation();
  const { api } = useApi();
  const lastReward = useCall<BN>(lastEra && api.query.staking.erasValidatorReward, [lastEra], OPT_REWARD);

  const progressStake = useMemo(
    () => getProgressInfo(totalStaked, totalIssuance),
    [totalIssuance, totalStaked]
  );

  const progressAvg = useMemo(
    () => getProgressInfo(lowStaked, avgStaked),
    [avgStaked, lowStaked]
  );

  const percent = <span className='percent'>%</span>;

  return (
    // <StyledSummaryBox className={className}>
    <div>

<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 p-4">
  <section style={{ background:'var(--box, #343A46)'}} className='rounded-xl'>
  <div className="flex items-center p-8 rounded-lg">
          <div className="inline-flex flex-shrink-0 items-center justify-center h-16 w-16 text-gray-500 bg-gray-100 hover:bg-gray-300 cursor-pointer rounded-full mr-6">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill='#6b7280' className='h-6 w-6'><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512z"/></svg>
          </div>
          <div>
          <CardSummary label={t('total staked')} progress={progressStake}>
        <FormatBalance
          className={progressStake.isBlurred ? '--tmp' : ''}
          value={progressStake.value}
          withSi
        />
      </CardSummary>
          </div>
        </div>
  </section>



  <section style={{ background:'var(--box, #343A46)'}} className='rounded-xl'>
  <div className="flex items-center p-8 rounded-lg">
          <div className="inline-flex flex-shrink-0 items-center justify-center h-16 w-16 text-gray-500 bg-gray-100 hover:bg-gray-300 cursor-pointer rounded-full mr-6">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill='#6b7280' className='h-6 w-6'><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512z"/></svg>
          </div>
          <div>
      <CardSummary label={t('returns')}>
        {totalIssuance && (stakedReturn > 0)
          ? Number.isFinite(stakedReturn)
            ? <>{stakedReturn.toFixed(1)}{percent}</>
            : '-.-%'
          : <span className='--tmp'>0.0{percent}</span>
        }
      </CardSummary>
    </div>
        </div>
  </section>



  
  {/* <section className="p-6 h-40 rounded-xl" style={{ background:'var(--box, #343A46)'}}>
  <div className="inline-flex flex-shrink-0 items-center justify-center h-16 w-16 text-gray-500 bg-gray-100 hover:bg-gray-300 cursor-pointer rounded-full mr-6">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill='#6b7280' className='h-6 w-6'><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512z"/></svg>
          </div>
    <div>
      <CardSummary label={t('returns')}>
        {totalIssuance && (stakedReturn > 0)
          ? Number.isFinite(stakedReturn)
            ? <>{stakedReturn.toFixed(1)}{percent}</>
            : '-.-%'
          : <span className='--tmp'>0.0{percent}</span>
        }
      </CardSummary>
    </div>
  </section> */}
  
  {/* <section>
    <div className="p-6 h-40 rounded-xl" style={{ background:'var(--box, #343A46)'}}>
      <CardSummary label={`${t('lowest / avg staked')}`} progress={progressAvg}>
        <span className={progressAvg.isBlurred ? '--tmp' : ''}>
          <FormatBalance value={progressAvg.value} withCurrency={false} withSi />
          &nbsp;/&nbsp;
          <FormatBalance className={progressAvg.isBlurred ? '--tmp' : ''} value={progressAvg.total} withSi />
        </span>
      </CardSummary>
    </div>
  </section> */}

  <section style={{ background:'var(--box, #343A46)'}} className='rounded-xl'>
  <div className="flex items-center p-8 rounded-lg">
          <div className="inline-flex flex-shrink-0 items-center justify-center h-16 w-16 text-gray-500 bg-gray-100 hover:bg-gray-300 cursor-pointer rounded-full mr-6">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill='#6b7280' className='h-6 w-6'><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512z"/></svg>
          </div>
          <div>
          <CardSummary label={`${t('lowest / avg staked')}`} progress={progressAvg}>
        <span className={progressAvg.isBlurred ? '--tmp' : ''}>
          <FormatBalance value={progressAvg.value} withCurrency={false} withSi />
          &nbsp;/&nbsp;
          <FormatBalance className={progressAvg.isBlurred ? '--tmp' : ''} value={progressAvg.total} withSi />
        </span>
      </CardSummary>
    </div>
        </div>
  </section>
  
  {/* {minNominated?.gt(BN_ZERO) && (
    <section>
      <div className="p-6 h-40 rounded-xl" style={{ background:'var(--box, #343A46)'}}>
        <CardSummary label={minNominatorBond ? t('min nominated / threshold') : t('min nominated')}>
          <FormatBalance value={minNominated} withCurrency={!minNominatorBond} withSi />
          {minNominatorBond && (
            <>
              &nbsp;/&nbsp;
              <FormatBalance value={minNominatorBond} withSi />
            </>
          )}
        </CardSummary>
      </div>
    </section>
  )} */}



{minNominated?.gt(BN_ZERO) && (
    <section style={{ background:'var(--box, #343A46)'}} className='rounded-xl'>
    <div className="flex items-center p-8 rounded-lg">
            <div className="inline-flex flex-shrink-0 items-center justify-center h-16 w-16 text-gray-500 bg-gray-100 hover:bg-gray-300 cursor-pointer rounded-full mr-6">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill='#6b7280' className='h-6 w-6'><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512z"/></svg>
            </div>
            <div>
            <CardSummary label={minNominatorBond ? t('min nominated / threshold') : t('min nominated')}>
          <FormatBalance value={minNominated} withCurrency={!minNominatorBond} withSi />
          {minNominatorBond && (
            <>
              &nbsp;/&nbsp;
              <FormatBalance value={minNominatorBond} withSi />
            </>
          )}
        </CardSummary>
      </div>
          </div>
    </section>
  )}
  
  {/* <section>
    <div className="p-6 h-40 rounded-xl" style={{ background:'var(--box, #343A46)'}}>
      <CardSummary label={t('last reward')}>
        <FormatBalance className={lastReward ? '' : '--tmp'} value={lastReward || 1} withSi />
      </CardSummary>
    </div>
  </section> */}


  <section style={{ background:'var(--box, #343A46)'}} className='rounded-xl'>
  <div className="flex items-center p-8 rounded-lg">
          <div className="inline-flex flex-shrink-0 items-center justify-center h-16 w-16 text-gray-500 bg-gray-100 hover:bg-gray-300 cursor-pointer rounded-full mr-6">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill='#6b7280' className='h-6 w-6'><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512z"/></svg>
          </div>
          <div>
          <CardSummary label={t('last reward')}>
        <FormatBalance className={lastReward ? '' : '--tmp'} value={lastReward || 1} withSi />
      </CardSummary>
    </div>
        </div>
  </section>



</div>

    {/* </StyledSummaryBox> */}
    </div>
  );
}

const StyledSummaryBox = styled(SummaryBox)`
  .percent {
    font-size: var(--font-percent-tiny);
  }
`;

export default React.memo(Summary);
