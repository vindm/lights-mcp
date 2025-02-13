import { Platform } from '#/packages/ads-account/constants/Platform';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { FieldRenderFormat, ModelField, isAIDimension } from '#/packages/model-field';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import type { AdCreative } from '#/src/types/AdCreative';

export const buildInsightItem = (
  field: ModelField | null | undefined,
  ad: AdCreative,
  adsAccount?: AdsAccount,
  allowEmpty = false
) => {
  const it =
    allowEmpty ||
    (field && typeof ad?.[field.propertyName] !== 'undefined' && ad?.[field.propertyName] !== null)
      ? {
          key: field.propertyName,
          value: ad?.[field.propertyName]
        }
      : null;

  if (!it || !field) {
    return null;
  }

  if (isAIDimension(field)) {
    if (!ad?.[field.propertyName] || ad?.[field.propertyName] === 'None') {
      return null;
    }
    return {
      ...it,
      name: field.name.replace('[AI] ', '')
    };
  }

  if (it.key === Breakdown.ASSET_TYPE) {
    return ad?.[Breakdown.ASSET_TYPE]
      ? {
          ...it,
          renderFormat: 'assetType'
        }
      : null;
  }

  if (it.key === Breakdown.CALL_TO_ACTION_TYPE) {
    return ad?.[Breakdown.CALL_TO_ACTION_TYPE]
      ? {
          ...it,
          // todo support more labels!
          value: { LEARN_MORE: 'Learn more' }[it.value]
        }
      : null;
  }

  if (adsAccount?.type === Platform.META) {
    return formatMetaItem(it, field, ad, adsAccount);
  }

  return it;
};

export const formatMetaItem = (it, field, ad, adsAccount) => {
  if (it.key === Breakdown.CAMPAIGN_NAME) {
    return ad?.[Breakdown.CAMPAIGN_ID]
      ? {
          ...it,
          name: 'Campaign',
          label: ad[Breakdown.CAMPAIGN_NAME],
          value: `https://adsmanager.facebook.com/adsmanager/manage/campaigns/edit?act=${ad[Breakdown.AD_ACCOUNT_ID]}&selected_campaign_ids=${ad[Breakdown.CAMPAIGN_ID]}`,
          renderFormat: FieldRenderFormat.URL
        }
      : it;
  }
  if (it.key === Breakdown.CAMPAIGN_ID) {
    return null;
  }

  if (it.key === Breakdown.ADSET_NAME) {
    return ad?.[Breakdown.ADSET_ID]
      ? {
          ...it,
          name: 'Adset',
          label: ad[Breakdown.ADSET_NAME],
          value: `https://adsmanager.facebook.com/adsmanager/manage/adsets/edit?act=${ad[Breakdown.AD_ACCOUNT_ID]}&selected_campaign_ids=${ad[Breakdown.CAMPAIGN_ID]}&selected_adset_ids=${ad[Breakdown.ADSET_ID]}`,
          renderFormat: FieldRenderFormat.URL
        }
      : it;
  }
  if (it.key === Breakdown.ADSET_ID) {
    return null;
  }

  if (it.key === Breakdown.AD_ID) {
    return {
      ...it,
      name: 'Ad',
      label: ad[Breakdown.AD_NAME],
      value: `https://adsmanager.facebook.com/adsmanager/manage/ads/edit?act=${ad[Breakdown.AD_ACCOUNT_ID]}&selected_campaign_ids=${ad[Breakdown.CAMPAIGN_ID]}&selected_adset_ids=${ad[Breakdown.ADSET_ID]}&selected_ad_ids=${ad[Breakdown.AD_ID]}`,
      renderFormat: FieldRenderFormat.URL,
      sublabel: `ID ${ad?.[Breakdown.AD_ID]}`
    };
  }
  if (it.key === Breakdown.AD_NAME) {
    return null;
  }

  if (it.key === Breakdown.AD_ACCOUNT_ID) {
    return {
      ...it,
      name: 'Account',
      label: adsAccount.adsAccountName,
      value: `https://adsmanager.facebook.com/adsmanager/manage/accounts?act=${ad[Breakdown.AD_ACCOUNT_ID]}`,
      renderFormat: FieldRenderFormat.URL
    };
  }
  if (it.key === Breakdown.AD_ACCOUNT_NAME) {
    return null;
  }

  if (it.key === Breakdown.FACEBOOK_PAGE_NAME) {
    return ad?.[Breakdown.FACEBOOK_PAGE_ID]
      ? {
          ...it,
          label: ad[Breakdown.FACEBOOK_PAGE_NAME],
          value: `https://facebook.com/${ad[Breakdown.FACEBOOK_PAGE_ID]}`,
          renderFormat: FieldRenderFormat.URL
        }
      : it;
  }
  if (it.key === Breakdown.FACEBOOK_PAGE_ID) {
    return null;
  }

  return it;
};
