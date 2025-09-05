// Copyright 2017-2024 @polkadot/app-extrinsics authors & contributors
// SPDX-License-Identifier: Apache-2.0

import type { SubmittableExtrinsic, SubmittableExtrinsicFunction } from '@polkadot/api/types';
import type { RawParam } from '@polkadot/react-params/types';
import type { DecodedExtrinsic } from './types.js';

import React, { useCallback, useState } from 'react';

import { Button, InputAddress, MarkError, TxButton } from '@polkadot/react-components';
import { useApi } from '@polkadot/react-hooks';
import { Extrinsic } from '@polkadot/react-params';
import { BalanceFree } from '@polkadot/react-query';

import { useTranslation } from './translate.js';

interface Props {
  className?: string;
  defaultValue: DecodedExtrinsic | null;
}

interface DefaultExtrinsic {
  defaultArgs?: RawParam[];
  defaultFn: SubmittableExtrinsicFunction<'promise'>;
}

function extractDefaults (value: DecodedExtrinsic | null, defaultFn: SubmittableExtrinsicFunction<'promise'>): DefaultExtrinsic {
  if (!value) {
    // console.log("defaultFn",defaultFn);
    
    return { defaultFn };
  }
  
  return {
    defaultArgs: value.call.args.map((value) => ({
      isValid: true,
      value
    })),
    defaultFn: value.fn
    
  };
  
}

function Selection ({ defaultValue }: Props): React.ReactElement<Props> {
  const { t } = useTranslation();
  // const { apiDefaultTxSudo } = useApi();
  const { api } = useApi();

  const [accountId, setAccountId] = useState<string | null>(null);
  // const [error, setError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [extrinsic, setExtrinsic] = useState<SubmittableExtrinsic<'promise'> | null>(null);
  // const [{ defaultArgs, defaultFn }] = useState<DefaultExtrinsic>(() => extractDefaults(defaultValue, api.tx.staking.bond));
  const [{ defaultArgs, defaultFn }] = useState<DefaultExtrinsic>(() => extractDefaults(defaultValue, api.tx.staking.bond));


  const _onExtrinsicChange = useCallback(
    (method?: SubmittableExtrinsic<'promise'>) =>
      setExtrinsic(() => method || null),
      []
  );

  const _onExtrinsicError = useCallback(
    (error?: Error | null) =>
      setError(error? error.message : null),
    []
  );

  return (
    <div className='mt-40 lg:mt-64' style={{ maxWidth: '600px', padding: '20px', borderRadius: '10px', boxShadow: '0 0 10px rgba(0,0,0,0.1)', background: '#f3f4f6' }}>
      <h2 style={{ textAlign: 'center', color: '#333' }}>Submit Staking Transaction</h2>

      <div className="container" style={{ margin: '20px 0' }}>
        <label style={{ fontSize: '16px', color: '#333' }}>Selected Account</label>
        <fieldset>
          <InputAddress
            labelExtra={
              <BalanceFree
                label={<span style={{ color: '#333' }}>{t('Free Balance')}</span>}
                params={accountId}
              />
            }
            onChange={setAccountId}
            type='account'
          />
        </fieldset>

        <label style={{ fontSize: '16px', color: '#333', marginTop: "10px" }}>
          Staking Transaction
        </label>
        <fieldset>
          <Extrinsic
            defaultArgs={defaultArgs}
            defaultValue={defaultFn}
            onChange={_onExtrinsicChange}
            onError={_onExtrinsicError}
          />
        </fieldset>
        <fieldset style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
          {error && !extrinsic && (
            <MarkError content={error} />
          )}
          <Button.Group>
            <TxButton
              extrinsic={extrinsic}
              icon='sign-in-alt'
              isUnsigned
              label={t('Submit Unsigned')}
              withSpinner
            />
            <TxButton
              accountId={accountId}
              extrinsic={extrinsic}
              icon='sign-in-alt'
              label={t('Submit Transaction')}
            />
            {/* </span> */}
          </Button.Group>
        </fieldset>
      </div>

    </div>
  );
}

export default React.memo(Selection);
