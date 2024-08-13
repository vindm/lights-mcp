export const mockUseModelFieldsReturnValue = {
  isLoading: false,
  modelFields: [
    {
      propertyName: 'accountId',
      name: 'Account id',
      fieldType: 'DIMENSION',
      aggregationType: 'null',
      sql: 'INSIGHTS.ACCOUNT_ID',
      visible: false,
      includeThumbnail: false,
      renderFormat: 'STRING',
      description: '',
      groupName: 'Default',
      fillEmptyValues: false,
      expressions: null
    },
    {
      propertyName: 'adId',
      name: 'Ad id',
      fieldType: 'DIMENSION',
      aggregationType: 'null',
      sql: 'AD.ID',
      visible: false,
      includeThumbnail: true,
      renderFormat: 'STRING',
      description: '',
      groupName: 'Default',
      fillEmptyValues: false,
      expressions: null
    },
    {
      propertyName: 'adName',
      name: 'Ad name',
      fieldType: 'DIMENSION',
      aggregationType: 'null',
      sql: 'AD.NAME',
      visible: true,
      includeThumbnail: true,
      renderFormat: 'STRING',
      description: 'Group together ads with identical ad names',
      groupName: 'Default',
      fillEmptyValues: false,
      expressions: null
    },
    {
      propertyName: 'adsetId',
      name: 'Adset id',
      fieldType: 'DIMENSION',
      aggregationType: 'null',
      sql: 'ADSET.ID',
      visible: false,
      includeThumbnail: false,
      renderFormat: 'STRING',
      description: '',
      groupName: 'Default',
      fillEmptyValues: false,
      expressions: null
    },
    {
      propertyName: 'adsetName',
      name: 'Adset name',
      fieldType: 'DIMENSION',
      aggregationType: 'null',
      sql: 'ADSET.NAME',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'STRING',
      description: 'Group together ads with identical adset names',
      groupName: 'Default',
      fillEmptyValues: false,
      expressions: null
    },
    {
      propertyName: 'campaignId',
      name: 'Campaign id',
      fieldType: 'DIMENSION',
      aggregationType: 'null',
      sql: 'CAMPAIGN.ID',
      visible: false,
      includeThumbnail: false,
      renderFormat: 'STRING',
      description: '',
      groupName: 'Default',
      fillEmptyValues: false,
      expressions: null
    },
    {
      propertyName: 'breakdown',
      name: 'Breakdown',
      fieldType: 'DIMENSION',
      aggregationType: 'null',
      sql: 'INSIGHTS.BREAKDOWN',
      visible: false,
      includeThumbnail: false,
      renderFormat: 'STRING',
      description: '',
      groupName: 'Default',
      fillEmptyValues: false,
      expressions: null
    },
    {
      propertyName: 'campaignName',
      name: 'Campaign name',
      fieldType: 'DIMENSION',
      aggregationType: 'null',
      sql: 'CAMPAIGN.NAME',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'STRING',
      description: 'Grouped together ads by campaign',
      groupName: 'Default',
      fillEmptyValues: false,
      expressions: null
    },
    {
      propertyName: 'facebookPageName',
      name: 'Facebook page',
      fieldType: 'DIMENSION',
      aggregationType: 'null',
      sql: 'PAGE.NAME',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'FACEBOOK_PAGE',
      description: 'Group together ads by Facebook Page',
      groupName: 'Default',
      fillEmptyValues: false,
      expressions: null
    },
    {
      propertyName: 'facebookPageId',
      name: 'Facebook page id',
      fieldType: 'DIMENSION',
      aggregationType: 'null',
      sql: 'ADCREATIVE.ACTOR_ID',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'STRING',
      description: '',
      groupName: 'Default',
      fillEmptyValues: false,
      expressions: null
    },
    {
      propertyName: 'creative',
      name: 'Creative',
      fieldType: 'DIMENSION',
      aggregationType: 'null',
      sql: 'ADCREATIVE.NAME',
      visible: true,
      includeThumbnail: true,
      renderFormat: 'STRING',
      description:
        'Grouped together ads by identical creative id. There are times when there may seem like there are two duplicate creatives, but the reason for this is the ID is different on each creative. So when creating new ads in ads manager, it is best to duplicate the ad so the creative remains the same (if needed),and we will bundle those together when viewing performance based on the creative asset itself. ',
      groupName: 'Default',
      fillEmptyValues: false,
      expressions: null
    },
    {
      propertyName: 'videoAsset',
      name: 'Video asset',
      fieldType: 'DIMENSION',
      aggregationType: 'null',
      sql: 'IFNULL(ADCREATIVE.VIDEO_ID, ADCREATIVE.ASSET_FEED_SPEC:asset_customization_rules[0].video_label.name::varchar)',
      visible: true,
      includeThumbnail: true,
      renderFormat: 'STRING',
      description:
        'Grouped together ads by identical videosThere are times when there may seem like there are two duplicate creatives, but the reason for this is the ID is different on each creative. So when creating new ads in ads manager, it is best to duplicate the ad so the creative remains the same (if needed),and we will bundle those together when viewing performance based on the creative asset itself. ',
      groupName: 'Default',
      fillEmptyValues: false,
      expressions: null
    },
    {
      propertyName: 'imageAsset',
      name: 'Image asset',
      fieldType: 'DIMENSION',
      aggregationType: 'null',
      sql: 'IFNULL(ADCREATIVE.IMAGE_HASH, ADCREATIVE.ASSET_FEED_SPEC:asset_customization_rules[0].image_label.name::varchar)',
      visible: true,
      includeThumbnail: true,
      renderFormat: 'STRING',
      description:
        'Grouped together ads by identical videosThere are times when there may seem like there are two duplicate creatives, but the reason for this is the ID is different on each creative. So when creating new ads in ads manager, it is best to duplicate the ad so the creative remains the same (if needed),and we will bundle those together when viewing performance based on the creative asset itself. ',
      groupName: 'Default',
      fillEmptyValues: false,
      expressions: null
    },
    {
      propertyName: 'dynamicImageAsset',
      name: 'Dynamic image asset',
      fieldType: 'DIMENSION',
      aggregationType: 'null',
      sql: 'IFF(ADSET.IS_DYNAMIC_CREATIVE, INSIGHTS.IMAGE_ASSET:name::varchar, NULL)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'STRING',
      description: 'Grouped by the broken down image asset for dynamic ads.',
      groupName: 'Default',
      fillEmptyValues: false,
      expressions: null
    },
    {
      propertyName: 'dynamicVideoAsset',
      name: 'Dynamic video asset',
      fieldType: 'DIMENSION',
      aggregationType: 'null',
      sql: 'IFF(ADSET.IS_DYNAMIC_CREATIVE, INSIGHTS.VIDEO_ASSET:name::varchar, NULL)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'STRING',
      description: 'Grouped by the broken down video asset for dynamic ads.',
      groupName: 'Default',
      fillEmptyValues: false,
      expressions: null
    },
    {
      propertyName: 'assetType',
      name: 'Asset type',
      fieldType: 'DIMENSION',
      aggregationType: 'null',
      sql: "\n        CASE\n        WHEN ADSET.IS_DYNAMIC_CREATIVE = TRUE\n        THEN 'DYNAMIC_CREATIVE'\n        WHEN ADCREATIVE.ASSET_FEED_SPEC:ad_formats[0] = 'CAROUSEL'\n        THEN 'CAROUSEL'\n        WHEN ADCREATIVE.ASSET_FEED_SPEC:asset_customization_rules[0].video_label.name::varchar is not null\n        AND ADCREATIVE.ASSET_FEED_SPEC:asset_customization_rules[0].image_label.name::varchar is not null\n        THEN 'MIXED'\n        WHEN ADCREATIVE.VIDEO_ID is not null\n        THEN 'VIDEO'\n        WHEN ADCREATIVE.ASSET_FEED_SPEC:asset_customization_rules[0].video_label.name::varchar is not null\n        THEN 'VIDEO'\n        WHEN ADCREATIVE.OBJECT_STORY_SPEC:image_hash::varchar is not null\n        THEN 'VIDEO'\n        WHEN ADCREATIVE.IMAGE_HASH is not null\n        THEN 'IMAGE'\n        WHEN ADCREATIVE.ASSET_FEED_SPEC:asset_customization_rules[0].image_label.name::varchar is not null\n        THEN 'IMAGE'\n        WHEN ADCREATIVE.PRODUCT_SET_ID is not null\n        THEN 'PRODUCT_CATALOG'\n        ELSE 'UNKNOWN'\n        END\n    ",
      visible: true,
      includeThumbnail: false,
      renderFormat: 'STRING',
      description:
        'Group together ads by asset types (e.video, image, carousel, product catalogue)',
      groupName: 'Default',
      fillEmptyValues: false,
      expressions: null
    },
    {
      propertyName: 'promotedPost',
      name: 'Is Promoted Post',
      fieldType: 'DIMENSION',
      aggregationType: 'null',
      sql: 'ADCREATIVE.ASSET_FEED_SPEC IS NULL',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'BOOLEAN',
      description: '',
      groupName: 'Default',
      fillEmptyValues: false,
      expressions: null
    },
    {
      propertyName: 'body',
      name: 'Copy',
      fieldType: 'DIMENSION',
      aggregationType: 'null',
      sql: 'IFNULL(ADCREATIVE.BODY, ADCREATIVE.ASSET_FEED_SPEC:bodies[0].text::varchar)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'STRING',
      description: 'Group together ads with identical copy',
      groupName: 'Default',
      fillEmptyValues: false,
      expressions: null
    },
    {
      propertyName: 'title',
      name: 'Headline',
      fieldType: 'DIMENSION',
      aggregationType: 'null',
      sql: 'IFNULL(ADCREATIVE.TITLE,ADCREATIVE.ASSET_FEED_SPEC:titles[0].text::varchar)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'STRING',
      description: 'Group together ads with identical headlines',
      groupName: 'Default',
      fillEmptyValues: false,
      expressions: null
    },
    {
      propertyName: 'landingPage',
      name: 'Landing page',
      fieldType: 'DIMENSION',
      aggregationType: 'null',
      sql: 'IFNULL(ADCREATIVE.LINK_URL,ADCREATIVE.ASSET_FEED_SPEC:link_urls[0].website_url::varchar)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'URL',
      description: 'Group together ads with identical landing pages',
      groupName: 'Default',
      fillEmptyValues: false,
      expressions: null
    },
    {
      propertyName: 'dateStart',
      name: 'Date start',
      fieldType: 'DIMENSION',
      aggregationType: 'null',
      sql: 'INSIGHTS.DATE_START',
      visible: false,
      includeThumbnail: false,
      renderFormat: 'STRING',
      description: '',
      groupName: 'Default',
      fillEmptyValues: true,
      expressions: null
    },
    {
      propertyName: 'callToActionType',
      name: 'Call to action',
      fieldType: 'DIMENSION',
      aggregationType: 'null',
      sql: 'ADCREATIVE.ASSET_FEED_SPEC:call_to_action_types[0]::varchar',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'STRING',
      description:
        'Group together ads with the same call to action (E.g. Open link, Shop now, Buy ticket)',
      groupName: 'Default',
      fillEmptyValues: false,
      expressions: null
    },
    {
      propertyName: 'thumbnailUrl',
      name: 'Thumbnail',
      fieldType: 'MEASUREMENT',
      aggregationType: 'ANY_VALUE',
      sql: 'ADCREATIVE.THUMBNAIL_S3_KEY',
      visible: false,
      includeThumbnail: false,
      renderFormat: 'IMAGE',
      description: '',
      groupName: null,
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'largeThumbnailUrl',
      name: 'Large Thumbnail',
      fieldType: 'MEASUREMENT',
      aggregationType: 'ANY_VALUE',
      sql: 'ADCREATIVE.LARGE_THUMBNAIL_S3_KEY',
      visible: false,
      includeThumbnail: false,
      renderFormat: 'IMAGE',
      description: '',
      groupName: null,
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'countAdId',
      name: 'Ad Count',
      fieldType: 'MEASUREMENT',
      aggregationType: 'UNIQUE_COUNT',
      sql: 'AD.ID',
      visible: false,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: 'Count of unique ads',
      groupName: null,
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'spend',
      name: 'Amount Spend',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'SPEND',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'Total amount spent',
      groupName: 'Performance',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'reach',
      name: 'Reach',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'REACH',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: 'Total number of unique users who have seen the ad',
      groupName: 'Performance',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'impressions',
      name: 'Impressions',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'IMPRESSIONS',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description:
        'Total number of times the ad was shown, including multiple times for a single user',
      groupName: 'Performance',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'cpm',
      name: 'CPM (Cost Per Mille)',
      fieldType: 'CALCULATED',
      aggregationType: 'null',
      sql: '#spend/iff(#impressions = 0, 0.000001, #impressions)*1000',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description:
        'Cost Per Mille (Cost Per Thousand Impressions) = (total ad spend / number of impressions) * 1000',
      groupName: 'Performance',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'videoViews',
      name: '3 second video views',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.actions:video_view',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: 'The number of video views',
      groupName: 'Video',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'thruPlays',
      name: 'Thruplay',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.VIDEO_15_SEC_WATCHED',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description:
        'Number of times the video was watched for 15 seconds or to completion if it is less than 15 seconds',
      groupName: 'Video',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'thruPlayCost',
      name: 'Cost per thruplay',
      fieldType: 'CALCULATED',
      aggregationType: 'null',
      sql: '#spend/iff(#thruPlays = 0, 0.000001, #thruPlays)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description:
        'Cost per thruplay. Thruplay is the number of times the video was watched for 15 seconds or to completion if it is less than 15 seconds',
      groupName: 'Video',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'thruPlayCR',
      name: 'Thruplay conversion rate',
      fieldType: 'CALCULATED',
      aggregationType: 'null',
      sql: '#thruPlays/iff(#impressions = 0, 0.000001, #impressions)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description:
        'Thruplay conversion rate. Thruplay is the number of times the video was watched for 15 seconds or to completion if it is less than 15 seconds',
      groupName: 'Video',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'video30sWatched',
      name: 'Video 30s watched',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.VIDEO_30_SEC_WATCHED',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description:
        'Number of times the video was watched for 30 seconds or to completion if it is less than 30 seconds',
      groupName: 'Video',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'videoP025Watched',
      name: 'Video 25% watched',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.VIDEO_P25_WATCHED',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: 'Number of times the video was watched for 25% or more',
      groupName: 'Video',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'videoP050Watched',
      name: 'Video 50% watched',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.VIDEO_P50_WATCHED',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: 'Number of times the video was watched for 50% or more',
      groupName: 'Video',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'videoP075Watched',
      name: 'Video 75% watched',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.VIDEO_P75_WATCHED',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: 'Number of times the video was watched for 75% or more',
      groupName: 'Video',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'videoP095Watched',
      name: 'Video 95% watched',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.VIDEO_P95_WATCHED',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: 'Number of times the video was watched for 95% or more',
      groupName: 'Video',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'videoP100Watched',
      name: 'Video 100% watched',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.VIDEO_P100_WATCHED',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: 'Number of times the video was watched for 100% of its length',
      groupName: 'Video',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'thumbstop',
      name: 'Thumbstop',
      fieldType: 'CALCULATED',
      aggregationType: 'null',
      sql: '#videoViews/iff(#impressions = 0, 0.000001, #impressions)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description: 'Percentage of users who watch a video after seeing thumbnail',
      groupName: 'Video',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'holdPlay',
      name: 'Holdplay',
      fieldType: 'CALCULATED',
      aggregationType: 'null',
      sql: '#thruPlays/iff(#videoViews = 0, 0.000001, #videoViews)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description:
        'Percentage of videos that users started playing that was played least 15 seconds',
      groupName: 'Video',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'videoP025WatchedRate',
      name: 'Video 25% watched rate',
      fieldType: 'CALCULATED',
      aggregationType: 'null',
      sql: '#videoP025Watched/iff(#impressions = 0, 0.000001, #impressions)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description: 'Percentage of views where user watches 25% of video',
      groupName: 'Video',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'costPerP025Watched',
      name: 'Cost per Video 25 watched',
      fieldType: 'CALCULATED',
      aggregationType: 'null',
      sql: '#spend/iff(#videoP025Watched = 0, 0.000001, #videoP025Watched)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'Cost per views where user watched 25% or more of video',
      groupName: 'Video',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'videoP050WatchedRate',
      name: 'Video 50% watched rate',
      fieldType: 'CALCULATED',
      aggregationType: 'null',
      sql: '#videoP050Watched/iff(#impressions = 0, 0.000001, #impressions)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description: 'Percentage of views where user watches 50% of video',
      groupName: 'Video',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'costPerP050Watched',
      name: 'Cost per Video 50% watched',
      fieldType: 'CALCULATED',
      aggregationType: 'null',
      sql: '#spend/iff(#videoP050Watched = 0, 0.000001, #videoP050Watched)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'Cost per views where user watched 50% or more of video',
      groupName: 'Video',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'videoP075WatchedRate',
      name: 'Video 75% watched rate',
      fieldType: 'CALCULATED',
      aggregationType: 'null',
      sql: '#videoP075Watched/iff(#impressions = 0, 0.000001, #impressions)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description: 'Percentage of views where user watches 75% of video',
      groupName: 'Video',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'costPerP075Watched',
      name: 'Cost per Video 75% watched',
      fieldType: 'CALCULATED',
      aggregationType: 'null',
      sql: '#spend/iff(#videoP075Watched = 0, 0.000001, #videoP075Watched)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'Cost per views where user watched 75% or more of video',
      groupName: 'Video',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'videoP095WatchedRate',
      name: 'Video 95% watched rate',
      fieldType: 'CALCULATED',
      aggregationType: 'null',
      sql: '#videoP095Watched/iff(#impressions = 0, 0.000001, #impressions)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description: 'Percentage of views where user watches 95% of video',
      groupName: 'Video',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'costPerP095Watched',
      name: 'Cost per Video 95% watched',
      fieldType: 'CALCULATED',
      aggregationType: 'null',
      sql: '#spend/iff(#videoP095Watched = 0, 0.000001, #videoP095Watched)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'Cost per views where user watched 95% or more of video',
      groupName: 'Video',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'videoP100WatchedRate',
      name: 'Video 100% watched rate',
      fieldType: 'CALCULATED',
      aggregationType: 'null',
      sql: '#videoP100Watched/iff(#impressions = 0, 0.000001, #impressions)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description: 'Percentage of views where user watches 100% of video',
      groupName: 'Video',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'costPerP100Watched',
      name: 'Cost per Video 100 watched',
      fieldType: 'CALCULATED',
      aggregationType: 'null',
      sql: '#spend/iff(#videoP100Watched = 0, 0.000001, #videoP100Watched)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'Cost per views where user watched 100% or more of video',
      groupName: 'Video',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'frequency',
      name: 'Frequency',
      fieldType: 'CALCULATED',
      aggregationType: 'null',
      sql: '#impressions/iff(#reach=0, 0.000001, #reach)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'FLOAT',
      description: 'The average number of times each Accounts Center account saw your ad.',
      groupName: 'Performance',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'clicks',
      name: 'Clicks',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.clicks',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: 'The number of clicks on your ads',
      groupName: 'Performance',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'ctr',
      name: 'CTR (Click Through Rate)',
      fieldType: 'CALCULATED',
      aggregationType: 'null',
      sql: '#clicks/iff(#impressions = 0, 0.000001, #impressions)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description: 'Click Through Rate = total number of clicks / total number of impressions',
      groupName: 'Performance',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'clicksCost',
      name: 'CPC (Cost Per Click)',
      fieldType: 'CALCULATED',
      aggregationType: 'null',
      sql: '#spend/iff(#clicks = 0, 0.000001, #clicks)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'Cost Per Click = (cost / clicks)',
      groupName: 'Performance',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'outboundClicks',
      name: 'Outbound Clicks',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.outbound_clicks:outbound_click',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: 'The number of outbound clicks',
      groupName: 'Performance',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'outboundClicksCP',
      name: 'CPC (Cost Per Outbound Click)',
      fieldType: 'CALCULATED',
      aggregationType: 'null',
      sql: '#spend/iff(#outboundClicks = 0, 0.000001, #outboundClicks)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'Cost Per Outbound Click = total ad spend / number of outbound clicks',
      groupName: 'Performance',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'outboundClicksCTR',
      name: 'CTR (Outbound Click Through Rate)',
      fieldType: 'CALCULATED',
      aggregationType: 'null',
      sql: '#outboundClicks/iff(#impressions = 0, 0.000001, #impressions)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description: 'Outbound Clicks Through Rate = number of outbound clicks / impressions',
      groupName: 'Performance',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'SuperadsAdAccountCreate',
      name: 'SuperadsAdAccountCreate',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: "INSIGHTS.conversions['offsite_conversion.fb_pixel_custom.SuperadsAdAccountCreate']",
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'SuperadsAdAccountCreateValue',
      name: 'SuperadsAdAccountCreate value',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: "INSIGHTS.conversion_values['offsite_conversion.fb_pixel_custom.SuperadsAdAccountCreate']",
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'SuperadsAdAccountCreateCP',
      name: 'Cost per SuperadsAdAccountCreate',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#spend/iff(#SuperadsAdAccountCreate = 0, 0.0001, #SuperadsAdAccountCreate)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'SuperadsAdAccountCreateCR',
      name: 'SuperadsAdAccountCreate Conversion Rate',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#SuperadsAdAccountCreate/iff(#impressions = 0, 0.0001, #impressions)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'HAMSCallBooked',
      name: 'HAMS CallBooked',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: "INSIGHTS.conversions['offsite_conversion.fb_pixel_custom.HAMS CallBooked']",
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'HAMSCallBookedValue',
      name: 'HAMS CallBooked value',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: "INSIGHTS.conversion_values['offsite_conversion.fb_pixel_custom.HAMS CallBooked']",
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'HAMSCallBookedCP',
      name: 'Cost per HAMS CallBooked',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#spend/iff(#HAMSCallBooked = 0, 0.0001, #HAMSCallBooked)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'HAMSCallBookedCR',
      name: 'HAMS CallBooked Conversion Rate',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#HAMSCallBooked/iff(#impressions = 0, 0.0001, #impressions)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'purchases',
      name: 'Purchases',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: "NVL(INSIGHTS.actions:omni_purchase, NVL(INSIGHTS.actions['offsite_conversion.fb_pixel_purchase'],0)+NVL(INSIGHTS.actions['offsite_conversion.fb_pixel_purchase'],0))",
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: 'The number of purchases made on Facebook',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'purchaseCP',
      name: 'Cost Per Purchase',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#spend/iff(#purchases = 0, 0.000001, #purchases)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'Cost Per Purchase = total ad spend / number of purchases made on Facebook',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'purchaseCR',
      name: 'Purchase Conversion Rate',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#purchases/iff(#clicks = 0, 0.000001, #clicks)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description: 'Purchase Conversion Rate = number of purchases made on Facebook / clicks',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'averageOrderValue',
      name: 'Average purchase value',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#purchaseValue/iff(#purchases = 0, 0.000001, #purchases)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description:
        'Average purchase value. Calculated by #purchaseValue/iff(#purchases=0,1,purchases)',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'purchaseValue',
      name: 'Purchase Value',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: "NVL(INSIGHTS.action_values:omni_purchase, NVL(INSIGHTS.action_values['offsite_conversion.fb_pixel_purchase'],0)+ NVL(INSIGHTS.action_values['onsite_conversion.purchase'],0))",
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'The value of all purchases',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'roas',
      name: 'ROAS',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#purchaseValue/iff(#spend = 0, 0.000001, #spend)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'FLOAT',
      description: 'Return on Ad Spend = total purchase value / total ad spend',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'leads',
      name: 'Leads',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: "NVL(INSIGHTS.actions:lead, INSIGHTS.actions['offsite_conversion.fb_pixel_lead'])",
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: 'The total number of offsite leads plus all On-Facebook leads',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'leadsCP',
      name: 'Cost Per Lead',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#spend/iff(#leads = 0, 0.000001, #leads)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'Cost Per Lead = total ad spend / total number of leads',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'leadsCR',
      name: 'Leads Conversion Rate',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#leads/iff(#clicks = 0, 0.000001, #clicks)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description: 'Leads Conversion Rate = total number of leads / clicks',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'leadValue',
      name: 'Leads Value',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: "NVL(INSIGHTS.action_values:lead, INSIGHTS.action_values['offsite_conversion.fb_pixel_lead'])",
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'The value of all Offsite Leads plus all On-Facebook Leads',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'addToWishlist',
      name: 'Add to Wishlist',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: "NVL(INSIGHTS.actions:omni_add_to_wishlist, NVL(INSIGHTS.actions['offsite_conversion.fb_pixel_add_to_wishlist'],0)+NVL(INSIGHTS.actions['onsite_conversion.add_to_wishlist'],0))",
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: 'The number of times items were added to wishlist',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'addToWishlistCP',
      name: 'Cost Per Add to Cart',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#spend/iff(#addToWishlist = 0, 0.000001, #addToWishlist)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description:
        'Cost Per Add to Wishlist = total ad spend / number of times items were added to the wishlist',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'addToWishlistCR',
      name: 'Add to Wishlist Conversion Rate',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#addToWishlist/iff(#clicks = 0, 0.000001, #clicks)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description:
        'Add to Wishlist Conversion Rate = number of times items were added to the wishlist / clicks',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'addToWishlistValue',
      name: 'Add to Wishlist value',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: "NVL(INSIGHTS.action_values:omni_add_to_wishlist, NVL(INSIGHTS.action_values['offsite_conversion.fb_pixel_add_to_wishlist'],0)+NVL(INSIGHTS.action_values['onsite_conversion.add_to_wishlist'],0))",
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: 'The total value of add to wishlist wishlist',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'messagingConversationStarted',
      name: 'Messaging Conversations Started',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.actions:onsite_conversion.messaging_conversation_started_7d',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: 'The number of messaging conversations started within 7 days',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'messagingConversationStartedCP',
      name: 'Cost Per Conversation Started',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#spend/iff(#messagingConversationStarted = 0, 0.000001, #messagingConversationStarted)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description:
        'Cost Per Messaging Conversation Started = total ad spend / number of messaging conversations started within 7 days',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'messagingConversationStartedCR',
      name: 'Messaging Conversations Started Conversion Rate',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#messagingConversationStarted/iff(#clicks = 0, 0.000001, #clicks)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description:
        'Messaging Conversations Started Conversion Rate = number of messaging conversations started within 7 days / clicks',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'messagingConversationStartedValue',
      name: 'Messaging Conversations Started Value',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.action_values:onsite_conversion.messaging_conversation_started_7d',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'The value of all Messaging Conversations Started within 7 days',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'startTrials',
      name: 'Trials Started',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.conversions:start_trial_total',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: 'The total number of trials started',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'startTrialCP',
      name: 'Cost Per Start Trial',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#spend/iff(#startTrials = 0, 0.000001, #startTrials)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'Cost Per Trial Started = total ad spend / total number of trials started',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'startTrialsCR',
      name: 'Trials Started Conversion Rate',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#startTrials/iff(#clicks = 0, 0.000001, #clicks)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description: 'Trials Started Conversion Rate = total number of trials started / clicks',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'startTrialValue',
      name: 'Trials Started Value',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.conversion_values:start_trial_total',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'The value of all Trials Started',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'postEngagement',
      name: 'Post Engagement',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.actions:post_engagement',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: 'The total post engagement',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'postEngagementCP',
      name: 'Cost Per Post Engagement',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#spend/iff(#postEngagement = 0, 0.000001, #postEngagement)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'Cost Per Post Engagement = total ad spend / total post engagement',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'postEngagementCR',
      name: 'Post Engagement Conversion Rate',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#postEngagement/iff(#clicks = 0, 0.000001, #clicks)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description: 'Post Engagement Conversion Rate = total post engagement / clicks',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'postEngagementValue',
      name: 'Post Engagement Value',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.action_values:post_engagement',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'The value of all Post Engagement',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'completedRegistration',
      name: 'Completed registrations',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: "NVL(INSIGHTS.actions:omni_complete_registration, NVL(INSIGHTS.actions['offsite_conversion.fb_pixel_complete_registration'],0)+NVL(INSIGHTS.actions['onsite_conversion.add_to_complete_registration'],0))",
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: 'The number of completed registrations',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'completedRegistrationCP',
      name: 'Cost Per Completed Registration',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#spend/iff(#completedRegistration = 0, 0.000001, #completedRegistration)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description:
        'Cost Per Completed Registration = total ad spend / number of completed registrations',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'completedRegistrationCR',
      name: 'Completed Registration Conversion Rate',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#completedRegistration/iff(#clicks = 0, 0.000001, #clicks)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description:
        'Completed Registration Conversion Rate = number of completed registrations / clicks',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'completeRegistrationValue',
      name: 'Complete Registration Value',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: "NVL(INSIGHTS.action_values:omni_complete_registration, NVL(INSIGHTS.action_values['offsite_conversion.fb_pixel_complete_registration'],0)+NVL(INSIGHTS.action_values['onsite_conversion.add_to_complete_registration'],0))",
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'The value of all Completed Registrations',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'contacts',
      name: 'Contacts',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'NVL(INSIGHTS.conversions:contact_total, COALESCE(INSIGHTS.conversions:contact_website, 0) + COALESCE(INSIGHTS.conversions:contact_mobile_app, 0) + COALESCE(INSIGHTS.conversions:contact_offline, 0))',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: 'The total number of contacts',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'contactsCP',
      name: 'Cost Per Contact',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#spend/iff(#contacts = 0, 0.000001, #contacts)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'Cost Per Contact = total ad spend / total number of contacts',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'contactsCR',
      name: 'Contacts Conversion Rate',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#contacts/iff(#clicks = 0, 0.000001, #clicks)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description: 'Contacts Conversion Rate = total number of contacts / clicks',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'contactsValue',
      name: 'Contacts Value',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.conversion_values:contact_total',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'The value of all Total Contacts',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'subscribes',
      name: 'Subscriptions',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.conversions:subscribe_total',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: 'The total number of subscriptions',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'subscribesCP',
      name: 'Cost Per Subscription',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#spend/iff(#subscribes = 0, 0.000001, #subscribes)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'Cost Per Subscription = total ad spend / total number of subscriptions',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'subscribesCR',
      name: 'Subscriptions Conversion Rate',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#subscribes/iff(#clicks = 0, 0.000001, #clicks)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description: 'Subscriptions Conversion Rate = total number of subscriptions / clicks',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'subscribesValue',
      name: 'Subscriptions Value',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.conversion_values:subscribe_total',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'The value of all Subscriptions',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'landingPageViews',
      name: 'Landing Page Views',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.actions:landing_page_view',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: 'The number of views on the landing page',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'landingPageViewsCP',
      name: 'Cost Per Landing Page View',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#spend/iff(#landingPageViews = 0, 0.000001, #landingPageViews)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description:
        'Cost Per Landing Page View = total ad spend / number of views on the landing page',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'landingPageViewsCR',
      name: 'Landing Page View Conversion Rate',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#landingPageViews/iff(#clicks = 0, 0.000001, #clicks)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description:
        'Landing Page View Conversion Rate = number of views on the landing page / clicks',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'landingPageViewsValue',
      name: 'Landing Page Views Value',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.action_values:landing_page_view',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'The value of all Landing Page Views',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'linkClicks',
      name: 'Link Clicks',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.actions:link_click',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: 'The number of link clicks',
      groupName: 'Performance',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'linkClicksCP',
      name: 'CPC (Cost Per Link Click)',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#spend/iff(#linkClicks = 0, 0.000001, #linkClicks)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'Cost Per Link Click = total ad spend / number of link clicks',
      groupName: 'Performance',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'linkClicksCTR',
      name: 'CTR (Link Click Through rate)',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#linkClicks/iff(#impressions = 0, 0.000001, #impressions)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description: 'Link Click Through Rate = number of link clicks / impressions',
      groupName: 'Performance',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'linkClicksValue',
      name: 'Link Clicks Value',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.action_values:link_click',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'The value of all Link Clicks',
      groupName: 'Performance',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'postComments',
      name: 'Post Comments',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.actions:comment',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: 'The number of comments on posts',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'postCommentsCP',
      name: 'Cost Per Post Comment',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#spend/iff(#postComments = 0, 0.000001, #postComments)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'Cost Per Post Comment = total ad spend / number of comments on posts',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'postCommentsCR',
      name: 'Post Comment Conversion Rate',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#postComments/iff(#clicks = 0, 0.000001, #clicks)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description: 'Post Comment Conversion Rate = number of comments on posts / clicks',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'postCommentsValue',
      name: 'Post Comments Value',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.action_values:comment',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'The value of all Post Comments',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'postReactions',
      name: 'Post Reactions',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.actions:post_reaction',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: 'The number of reactions on posts',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'postReactionsCP',
      name: 'Cost Per Post Reaction',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#spend/iff(#postReactions = 0, 0.000001, #postReactions)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'Cost Per Post Reaction = total ad spend / number of reactions on posts',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'postReactionsCR',
      name: 'Post Reactions Conversion Rate',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#postReactions/iff(#clicks = 0, 0.000001, #clicks)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description: 'Post Reactions Conversion Rate = number of reactions on posts / clicks',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'postReactionsValue',
      name: 'Post Reactions Value',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.action_values:post_reaction',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'The value of all Post Reactions',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'viewContent',
      name: 'View Content',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: "NVL(INSIGHTS.actions:omni_view_content, NVL(INSIGHTS.actions['offsite_conversion.fb_pixel_view_content'],0)+NVL(INSIGHTS.actions['onsite_conversion.view_content'],0))",
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: 'The number of content views',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'viewContentCP',
      name: 'Cost Per View Content',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#spend/iff(#viewContent = 0, 0.000001, #viewContent)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'Cost Per View Content = total ad spend / number of content views',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'viewContentCR',
      name: 'View Content Conversion Rate',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#viewContent/iff(#clicks = 0, 0.000001, #clicks)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description: 'View Content Conversion Rate = number of content views / clicks',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'viewContentValue',
      name: 'View Content Value',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: "NVL(INSIGHTS.action_values:omni_view_content, NVL(INSIGHTS.action_values['offsite_conversion.fb_pixel_view_content'],0)+NVL(INSIGHTS.action_values['onsite_conversion.view_content'],0))",
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'The value of all Content Views',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'submitApplications',
      name: 'Applications Submitted',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.conversions:submit_application_total',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: 'The total number of applications submitted',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'submitApplicationsCP',
      name: 'Cost Per Submit Application',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#spend/iff(#submitApplications = 0, 0.000001, #submitApplications)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description:
        'Cost Per Application Submitted = total ad spend / total number of applications submitted',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'submitApplicationsCR',
      name: 'Applications Submitted Conversion Rate',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#submitApplications/iff(#clicks = 0, 0.000001, #clicks)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description:
        'Applications Submitted Conversion Rate = total number of applications submitted / clicks',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'submitApplicationsValue',
      name: 'Applications Submitted Value',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.conversion_values:submit_application_total',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'The value of all Applications Submitted',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'SuperadsSignup',
      name: 'SuperadsSignup',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: "INSIGHTS.conversions['offsite_conversion.fb_pixel_custom.SuperadsSignup']",
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'SuperadsSignupValue',
      name: 'SuperadsSignup value',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: "INSIGHTS.conversion_values['offsite_conversion.fb_pixel_custom.SuperadsSignup']",
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'SuperadsSignupCP',
      name: 'Cost per SuperadsSignup',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#spend/iff(#SuperadsSignup = 0, 0.0001, #SuperadsSignup)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'SuperadsSignupCR',
      name: 'SuperadsSignup Conversion Rate',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#SuperadsSignup/iff(#impressions = 0, 0.0001, #impressions)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'adAccountcreate',
      name: 'AdAccount.create',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: "INSIGHTS.conversions['offsite_conversion.fb_pixel_custom.adAccount.create']",
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'adAccountcreateValue',
      name: 'AdAccount.create value',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: "INSIGHTS.conversion_values['offsite_conversion.fb_pixel_custom.adAccount.create']",
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'adAccountcreateCP',
      name: 'Cost per AdAccount.create',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#spend/iff(#adAccountcreate = 0, 0.0001, #adAccountcreate)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'adAccountcreateCR',
      name: 'AdAccount.create Conversion Rate',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#adAccountcreate/iff(#impressions = 0, 0.0001, #impressions)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'authsignupprovider',
      name: 'Auth.signup.provider',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: "INSIGHTS.conversions['offsite_conversion.fb_pixel_custom.auth.signup.provider']",
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'authsignupproviderValue',
      name: 'Auth.signup.provider value',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: "INSIGHTS.conversion_values['offsite_conversion.fb_pixel_custom.auth.signup.provider']",
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'authsignupproviderCP',
      name: 'Cost per Auth.signup.provider',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#spend/iff(#authsignupprovider = 0, 0.0001, #authsignupprovider)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'authsignupproviderCR',
      name: 'Auth.signup.provider Conversion Rate',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#authsignupprovider/iff(#impressions = 0, 0.0001, #impressions)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'postShares',
      name: 'Post Shares',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.actions:post',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: 'The number of times posts have been shared',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'postShareCP',
      name: 'Cost Per Post Share',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#spend/iff(#postShares = 0, 0.000001, #postShares)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'Cost Per Post Share = total ad spend / number of times posts have been shared',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'postSharesCR',
      name: 'Post Shares Conversion Rate',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#postShares/iff(#clicks = 0, 0.000001, #clicks)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description: 'Post Shares Conversion Rate = number of times posts have been shared / clicks',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'postSharesValue',
      name: 'Post Shares Value',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.action_values:post',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'The value of all Post Shares',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'initiatedCheckouts',
      name: 'Initiated checkouts',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: "NVL(INSIGHTS.actions:omni_initiate_checkout, NVL(INSIGHTS.actions['offsite_conversion.fb_pixel_initiate_checkout'],0)+NVL(INSIGHTS.actions['onsite_conversion.initiate_checkout'],0))",
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: 'The number of checkouts initiated',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'initiatedCheckoutsCP',
      name: 'Cost Per Initiated Checkout',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#spend/iff(#initiatedCheckouts = 0, 0.000001, #initiatedCheckouts)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'Cost Per Initiated Checkout = total ad spend / number of checkouts initiated',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'initiatedCheckoutsCR',
      name: 'Initiated Checkout Conversion Rate',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#initiatedCheckouts/iff(#clicks = 0, 0.000001, #clicks)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description: 'Initiated Checkout Conversion Rate = number of checkouts initiated / clicks',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'initiatedCheckoutsValue',
      name: 'Initiated Checkout Value',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: "NVL(INSIGHTS.action_values:omni_initiate_checkout, NVL(INSIGHTS.action_values['offsite_conversion.fb_pixel_initiate_checkout'],0)+NVL(INSIGHTS.action_values['onsite_conversion.initiate_checkout'],0))",
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'The value of all Initiated Checkouts',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'call_booked_50',
      name: 'Call Booked 50+',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: "INSIGHTS.conversions['offsite_conversion.fb_pixel_custom.call_booked_50+']",
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'call_booked_50Value',
      name: 'Call Booked 50+ value',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: "INSIGHTS.conversion_values['offsite_conversion.fb_pixel_custom.call_booked_50+']",
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'call_booked_50CP',
      name: 'Cost per Call Booked 50+',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#spend/iff(#call_booked_50 = 0, 0.0001, #call_booked_50)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'call_booked_50CR',
      name: 'Call Booked 50+ Conversion Rate',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#call_booked_50/iff(#impressions = 0, 0.0001, #impressions)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'pageEngagement',
      name: 'Page Engagement',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.actions:page_engagement',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: 'The total page engagement',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'pageEngagementCP',
      name: 'Cost Per Page Engagement',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#spend/iff(#pageEngagement = 0, 0.000001, #pageEngagement)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'Cost Per Page Engagement = total ad spend / total page engagement',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'pageEngagementCR',
      name: 'Page Engagement Conversion Rate',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#pageEngagement/iff(#clicks = 0, 0.000001, #clicks)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description: 'Page Engagement Conversion Rate = total page engagement / clicks',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'pageEngagementValue',
      name: 'Page Engagement Value',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.action_values:page_engagement',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'The value of all Page Engagement',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'messagingFirstReply',
      name: 'New Messaging Conversations',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.actions:onsite_conversion.messaging_first_reply',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: 'The number of first replies in new messaging conversations',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'messagingFirstReplyCP',
      name: 'Cost Per New Messaging Conversation ',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#spend/iff(#messagingFirstReply = 0, 0.000001, #messagingFirstReply)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description:
        'Cost Per New Messaging Conversation = total ad spend / number of first replies in new messaging conversations',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'messagingFirstReplyCR',
      name: 'New Messaging Conversations Conversion Rate',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#messagingFirstReply/iff(#clicks = 0, 0.000001, #clicks)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description:
        'New Messaging Conversations Conversion Rate = number of first replies in new messaging conversations / clicks',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'messagingFirstReplyValue',
      name: 'New Messaging Conversations Value',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.action_values:onsite_conversion.messaging_first_reply',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'The value of all first replies in New Messaging Conversations',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'QualityLead',
      name: 'QualityLead',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: "INSIGHTS.conversions['offsite_conversion.fb_pixel_custom.QualityLead']",
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'QualityLeadValue',
      name: 'QualityLead value',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: "INSIGHTS.conversion_values['offsite_conversion.fb_pixel_custom.QualityLead']",
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'QualityLeadCP',
      name: 'Cost per QualityLead',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#spend/iff(#QualityLead = 0, 0.0001, #QualityLead)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'QualityLeadCR',
      name: 'QualityLead Conversion Rate',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#QualityLead/iff(#impressions = 0, 0.0001, #impressions)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'pageLikes',
      name: 'Page Likes',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.actions:like',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: 'The number of likes on the page',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'pageLikesCP',
      name: 'Cost Per Page Like',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#spend/iff(#pageLikes = 0, 0.000001, #pageLikes)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'Cost Per Page Like = total ad spend / number of likes on the page',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'pageLikesCR',
      name: 'Page Like Conversion Rate',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#pageLikes/iff(#clicks = 0, 0.000001, #clicks)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description: 'Page Like Conversion Rate = number of likes on the page / clicks',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'pageLikesValue',
      name: 'Page Likes Value',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: 'INSIGHTS.action_values:like',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: 'The value of all Page Likes',
      groupName: 'Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'signup',
      name: 'Signup',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: "INSIGHTS.conversions['offsite_conversion.fb_pixel_custom.signup']",
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'signupValue',
      name: 'Signup value',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: "INSIGHTS.conversion_values['offsite_conversion.fb_pixel_custom.signup']",
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'signupCP',
      name: 'Cost per Signup',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#spend/iff(#signup = 0, 0.0001, #signup)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'signupCR',
      name: 'Signup Conversion Rate',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#signup/iff(#impressions = 0, 0.0001, #impressions)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'SpotifyClick',
      name: 'SpotifyClick',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: "INSIGHTS.conversions['offsite_conversion.fb_pixel_custom.SpotifyClick']",
      visible: true,
      includeThumbnail: false,
      renderFormat: 'NUMBER',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'SpotifyClickValue',
      name: 'SpotifyClick value',
      fieldType: 'MEASUREMENT',
      aggregationType: 'SUM',
      sql: "INSIGHTS.conversion_values['offsite_conversion.fb_pixel_custom.SpotifyClick']",
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'SpotifyClickCP',
      name: 'Cost per SpotifyClick',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#spend/iff(#SpotifyClick = 0, 0.0001, #SpotifyClick)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'MONEY',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'SpotifyClickCR',
      name: 'SpotifyClick Conversion Rate',
      fieldType: 'CALCULATED',
      aggregationType: null,
      sql: '#SpotifyClick/iff(#impressions = 0, 0.0001, #impressions)',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'PERCENTAGE',
      description: '',
      groupName: 'Custom Conversion',
      fillEmptyValues: null,
      expressions: null
    },
    {
      propertyName: 'customAudience type',
      name: 'Audience Type',
      fieldType: 'CUSTOM_DIMENSION',
      aggregationType: null,
      sql: '',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'STRING',
      description: '',
      groupName: 'Custom',
      fillEmptyValues: null,
      expressions: [
        {
          type: 'GROUP_EXPRESSION',
          groupName: 'Lookalikes',
          rules: [
            {
              adAccountId: '76f447be-fa93-499e-adfe-7d7760fe708a',
              operator: 'AND',
              conditions: [
                {
                  propertyName: 'adsetName',
                  operator: 'CONTAINS',
                  value: 'LAL'
                }
              ]
            }
          ]
        },
        {
          type: 'GROUP_EXPRESSION',
          groupName: 'Customer List',
          rules: [
            {
              adAccountId: '76f447be-fa93-499e-adfe-7d7760fe708a',
              operator: 'AND',
              conditions: [
                {
                  propertyName: 'adsetName',
                  operator: 'CONTAINS',
                  value: 'CB'
                }
              ]
            }
          ]
        }
      ]
    },
    {
      propertyName: 'customGeo',
      name: 'Geo',
      fieldType: 'CUSTOM_DIMENSION',
      aggregationType: null,
      sql: '',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'STRING',
      description: '',
      groupName: 'Custom',
      fillEmptyValues: null,
      expressions: [
        {
          type: 'GROUP_EXPRESSION',
          groupName: 'Main Countries',
          rules: [
            {
              adAccountId: '76f447be-fa93-499e-adfe-7d7760fe708a',
              operator: 'AND',
              conditions: [
                {
                  propertyName: 'adsetName',
                  operator: 'CONTAINS',
                  value: 'MC'
                }
              ]
            }
          ]
        },
        {
          type: 'GROUP_EXPRESSION',
          groupName: 'New Markets',
          rules: [
            {
              adAccountId: '76f447be-fa93-499e-adfe-7d7760fe708a',
              operator: 'AND',
              conditions: [
                {
                  propertyName: 'adsetName',
                  operator: 'CONTAINS',
                  value: 'NM'
                }
              ]
            }
          ]
        }
      ]
    },
    {
      propertyName: 'customAi',
      name: 'AI',
      fieldType: 'CUSTOM_DIMENSION',
      aggregationType: null,
      sql: '',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'STRING',
      description: '',
      groupName: 'Custom',
      fillEmptyValues: null,
      expressions: [
        {
          type: 'GROUP_EXPRESSION',
          groupName: 'Direct Mention',
          rules: [
            {
              adAccountId: '76f447be-fa93-499e-adfe-7d7760fe708a',
              operator: 'OR',
              conditions: [
                {
                  propertyName: 'adName',
                  operator: 'CONTAINS',
                  value: 'AI'
                },
                {
                  propertyName: 'adName',
                  operator: 'CONTAINS',
                  value: 'therapy'
                }
              ]
            }
          ]
        },
        {
          type: 'GROUP_EXPRESSION',
          groupName: 'Indirect Mention',
          rules: [
            {
              adAccountId: '76f447be-fa93-499e-adfe-7d7760fe708a',
              operator: 'AND',
              conditions: [
                {
                  propertyName: 'adName',
                  operator: 'CONTAINS',
                  value: 'armsd'
                }
              ]
            }
          ]
        },
        {
          type: 'GROUP_EXPRESSION',
          groupName: 'No Mention',
          rules: [
            {
              adAccountId: '76f447be-fa93-499e-adfe-7d7760fe708a',
              operator: 'OR',
              conditions: [
                {
                  propertyName: 'adName',
                  operator: 'NOT_CONTAINS',
                  value: 'AI'
                },
                {
                  propertyName: 'adName',
                  operator: 'NOT_CONTAINS',
                  value: 'therapy'
                },
                {
                  propertyName: 'adName',
                  operator: 'NOT_CONTAINS',
                  value: 'armsd'
                }
              ]
            }
          ]
        }
      ]
    },
    {
      propertyName: 'customAi campaign',
      name: 'AI Campaign',
      fieldType: 'CUSTOM_DIMENSION',
      aggregationType: null,
      sql: '',
      visible: true,
      includeThumbnail: false,
      renderFormat: 'STRING',
      description: '',
      groupName: 'Custom',
      fillEmptyValues: null,
      expressions: [
        {
          type: 'GROUP_EXPRESSION',
          groupName: 'AI Ads',
          rules: [
            {
              adAccountId: '76f447be-fa93-499e-adfe-7d7760fe708a',
              operator: 'AND',
              conditions: [
                {
                  propertyName: 'adName',
                  operator: 'CONTAINS',
                  value: '_AIC'
                }
              ]
            }
          ]
        },
        {
          type: 'GROUP_EXPRESSION',
          groupName: 'Regular Ads',
          rules: [
            {
              adAccountId: '76f447be-fa93-499e-adfe-7d7760fe708a',
              operator: 'AND',
              conditions: [
                {
                  propertyName: 'adName',
                  operator: 'NOT_CONTAINS',
                  value: '_AIC'
                }
              ]
            }
          ]
        }
      ]
    }
  ],
  modelFieldsMap: new Map([
    [
      'accountId',
      {
        propertyName: 'accountId',
        name: 'Account id',
        fieldType: 'DIMENSION',
        aggregationType: 'null',
        sql: 'INSIGHTS.ACCOUNT_ID',
        visible: false,
        includeThumbnail: false,
        renderFormat: 'STRING',
        description: '',
        groupName: 'Default',
        fillEmptyValues: false,
        expressions: null
      }
    ],
    [
      'adId',
      {
        propertyName: 'adId',
        name: 'Ad id',
        fieldType: 'DIMENSION',
        aggregationType: 'null',
        sql: 'AD.ID',
        visible: false,
        includeThumbnail: true,
        renderFormat: 'STRING',
        description: '',
        groupName: 'Default',
        fillEmptyValues: false,
        expressions: null
      }
    ],
    [
      'adName',
      {
        propertyName: 'adName',
        name: 'Ad name',
        fieldType: 'DIMENSION',
        aggregationType: 'null',
        sql: 'AD.NAME',
        visible: true,
        includeThumbnail: true,
        renderFormat: 'STRING',
        description: 'Group together ads with identical ad names',
        groupName: 'Default',
        fillEmptyValues: false,
        expressions: null
      }
    ],
    [
      'adsetId',
      {
        propertyName: 'adsetId',
        name: 'Adset id',
        fieldType: 'DIMENSION',
        aggregationType: 'null',
        sql: 'ADSET.ID',
        visible: false,
        includeThumbnail: false,
        renderFormat: 'STRING',
        description: '',
        groupName: 'Default',
        fillEmptyValues: false,
        expressions: null
      }
    ],
    [
      'adsetName',
      {
        propertyName: 'adsetName',
        name: 'Adset name',
        fieldType: 'DIMENSION',
        aggregationType: 'null',
        sql: 'ADSET.NAME',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'STRING',
        description: 'Group together ads with identical adset names',
        groupName: 'Default',
        fillEmptyValues: false,
        expressions: null
      }
    ],
    [
      'campaignId',
      {
        propertyName: 'campaignId',
        name: 'Campaign id',
        fieldType: 'DIMENSION',
        aggregationType: 'null',
        sql: 'CAMPAIGN.ID',
        visible: false,
        includeThumbnail: false,
        renderFormat: 'STRING',
        description: '',
        groupName: 'Default',
        fillEmptyValues: false,
        expressions: null
      }
    ],
    [
      'breakdown',
      {
        propertyName: 'breakdown',
        name: 'Breakdown',
        fieldType: 'DIMENSION',
        aggregationType: 'null',
        sql: 'INSIGHTS.BREAKDOWN',
        visible: false,
        includeThumbnail: false,
        renderFormat: 'STRING',
        description: '',
        groupName: 'Default',
        fillEmptyValues: false,
        expressions: null
      }
    ],
    [
      'campaignName',
      {
        propertyName: 'campaignName',
        name: 'Campaign name',
        fieldType: 'DIMENSION',
        aggregationType: 'null',
        sql: 'CAMPAIGN.NAME',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'STRING',
        description: 'Grouped together ads by campaign',
        groupName: 'Default',
        fillEmptyValues: false,
        expressions: null
      }
    ],
    [
      'facebookPageName',
      {
        propertyName: 'facebookPageName',
        name: 'Facebook page',
        fieldType: 'DIMENSION',
        aggregationType: 'null',
        sql: 'PAGE.NAME',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'FACEBOOK_PAGE',
        description: 'Group together ads by Facebook Page',
        groupName: 'Default',
        fillEmptyValues: false,
        expressions: null
      }
    ],
    [
      'facebookPageId',
      {
        propertyName: 'facebookPageId',
        name: 'Facebook page id',
        fieldType: 'DIMENSION',
        aggregationType: 'null',
        sql: 'ADCREATIVE.ACTOR_ID',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'STRING',
        description: '',
        groupName: 'Default',
        fillEmptyValues: false,
        expressions: null
      }
    ],
    [
      'creative',
      {
        propertyName: 'creative',
        name: 'Creative',
        fieldType: 'DIMENSION',
        aggregationType: 'null',
        sql: 'ADCREATIVE.NAME',
        visible: true,
        includeThumbnail: true,
        renderFormat: 'STRING',
        description:
          'Grouped together ads by identical creative id. There are times when there may seem like there are two duplicate creatives, but the reason for this is the ID is different on each creative. So when creating new ads in ads manager, it is best to duplicate the ad so the creative remains the same (if needed),and we will bundle those together when viewing performance based on the creative asset itself. ',
        groupName: 'Default',
        fillEmptyValues: false,
        expressions: null
      }
    ],
    [
      'videoAsset',
      {
        propertyName: 'videoAsset',
        name: 'Video asset',
        fieldType: 'DIMENSION',
        aggregationType: 'null',
        sql: 'IFNULL(ADCREATIVE.VIDEO_ID, ADCREATIVE.ASSET_FEED_SPEC:asset_customization_rules[0].video_label.name::varchar)',
        visible: true,
        includeThumbnail: true,
        renderFormat: 'STRING',
        description:
          'Grouped together ads by identical videosThere are times when there may seem like there are two duplicate creatives, but the reason for this is the ID is different on each creative. So when creating new ads in ads manager, it is best to duplicate the ad so the creative remains the same (if needed),and we will bundle those together when viewing performance based on the creative asset itself. ',
        groupName: 'Default',
        fillEmptyValues: false,
        expressions: null
      }
    ],
    [
      'imageAsset',
      {
        propertyName: 'imageAsset',
        name: 'Image asset',
        fieldType: 'DIMENSION',
        aggregationType: 'null',
        sql: 'IFNULL(ADCREATIVE.IMAGE_HASH, ADCREATIVE.ASSET_FEED_SPEC:asset_customization_rules[0].image_label.name::varchar)',
        visible: true,
        includeThumbnail: true,
        renderFormat: 'STRING',
        description:
          'Grouped together ads by identical videosThere are times when there may seem like there are two duplicate creatives, but the reason for this is the ID is different on each creative. So when creating new ads in ads manager, it is best to duplicate the ad so the creative remains the same (if needed),and we will bundle those together when viewing performance based on the creative asset itself. ',
        groupName: 'Default',
        fillEmptyValues: false,
        expressions: null
      }
    ],
    [
      'dynamicImageAsset',
      {
        propertyName: 'dynamicImageAsset',
        name: 'Dynamic image asset',
        fieldType: 'DIMENSION',
        aggregationType: 'null',
        sql: 'IFF(ADSET.IS_DYNAMIC_CREATIVE, INSIGHTS.IMAGE_ASSET:name::varchar, NULL)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'STRING',
        description: 'Grouped by the broken down image asset for dynamic ads.',
        groupName: 'Default',
        fillEmptyValues: false,
        expressions: null
      }
    ],
    [
      'dynamicVideoAsset',
      {
        propertyName: 'dynamicVideoAsset',
        name: 'Dynamic video asset',
        fieldType: 'DIMENSION',
        aggregationType: 'null',
        sql: 'IFF(ADSET.IS_DYNAMIC_CREATIVE, INSIGHTS.VIDEO_ASSET:name::varchar, NULL)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'STRING',
        description: 'Grouped by the broken down video asset for dynamic ads.',
        groupName: 'Default',
        fillEmptyValues: false,
        expressions: null
      }
    ],
    [
      'assetType',
      {
        propertyName: 'assetType',
        name: 'Asset type',
        fieldType: 'DIMENSION',
        aggregationType: 'null',
        sql: "\n        CASE\n        WHEN ADSET.IS_DYNAMIC_CREATIVE = TRUE\n        THEN 'DYNAMIC_CREATIVE'\n        WHEN ADCREATIVE.ASSET_FEED_SPEC:ad_formats[0] = 'CAROUSEL'\n        THEN 'CAROUSEL'\n        WHEN ADCREATIVE.ASSET_FEED_SPEC:asset_customization_rules[0].video_label.name::varchar is not null\n        AND ADCREATIVE.ASSET_FEED_SPEC:asset_customization_rules[0].image_label.name::varchar is not null\n        THEN 'MIXED'\n        WHEN ADCREATIVE.VIDEO_ID is not null\n        THEN 'VIDEO'\n        WHEN ADCREATIVE.ASSET_FEED_SPEC:asset_customization_rules[0].video_label.name::varchar is not null\n        THEN 'VIDEO'\n        WHEN ADCREATIVE.OBJECT_STORY_SPEC:image_hash::varchar is not null\n        THEN 'VIDEO'\n        WHEN ADCREATIVE.IMAGE_HASH is not null\n        THEN 'IMAGE'\n        WHEN ADCREATIVE.ASSET_FEED_SPEC:asset_customization_rules[0].image_label.name::varchar is not null\n        THEN 'IMAGE'\n        WHEN ADCREATIVE.PRODUCT_SET_ID is not null\n        THEN 'PRODUCT_CATALOG'\n        ELSE 'UNKNOWN'\n        END\n    ",
        visible: true,
        includeThumbnail: false,
        renderFormat: 'STRING',
        description:
          'Group together ads by asset types (e.video, image, carousel, product catalogue)',
        groupName: 'Default',
        fillEmptyValues: false,
        expressions: null
      }
    ],
    [
      'promotedPost',
      {
        propertyName: 'promotedPost',
        name: 'Is Promoted Post',
        fieldType: 'DIMENSION',
        aggregationType: 'null',
        sql: 'ADCREATIVE.ASSET_FEED_SPEC IS NULL',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'BOOLEAN',
        description: '',
        groupName: 'Default',
        fillEmptyValues: false,
        expressions: null
      }
    ],
    [
      'body',
      {
        propertyName: 'body',
        name: 'Copy',
        fieldType: 'DIMENSION',
        aggregationType: 'null',
        sql: 'IFNULL(ADCREATIVE.BODY, ADCREATIVE.ASSET_FEED_SPEC:bodies[0].text::varchar)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'STRING',
        description: 'Group together ads with identical copy',
        groupName: 'Default',
        fillEmptyValues: false,
        expressions: null
      }
    ],
    [
      'title',
      {
        propertyName: 'title',
        name: 'Headline',
        fieldType: 'DIMENSION',
        aggregationType: 'null',
        sql: 'IFNULL(ADCREATIVE.TITLE,ADCREATIVE.ASSET_FEED_SPEC:titles[0].text::varchar)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'STRING',
        description: 'Group together ads with identical headlines',
        groupName: 'Default',
        fillEmptyValues: false,
        expressions: null
      }
    ],
    [
      'landingPage',
      {
        propertyName: 'landingPage',
        name: 'Landing page',
        fieldType: 'DIMENSION',
        aggregationType: 'null',
        sql: 'IFNULL(ADCREATIVE.LINK_URL,ADCREATIVE.ASSET_FEED_SPEC:link_urls[0].website_url::varchar)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'URL',
        description: 'Group together ads with identical landing pages',
        groupName: 'Default',
        fillEmptyValues: false,
        expressions: null
      }
    ],
    [
      'dateStart',
      {
        propertyName: 'dateStart',
        name: 'Date start',
        fieldType: 'DIMENSION',
        aggregationType: 'null',
        sql: 'INSIGHTS.DATE_START',
        visible: false,
        includeThumbnail: false,
        renderFormat: 'STRING',
        description: '',
        groupName: 'Default',
        fillEmptyValues: true,
        expressions: null
      }
    ],
    [
      'callToActionType',
      {
        propertyName: 'callToActionType',
        name: 'Call to action',
        fieldType: 'DIMENSION',
        aggregationType: 'null',
        sql: 'ADCREATIVE.ASSET_FEED_SPEC:call_to_action_types[0]::varchar',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'STRING',
        description:
          'Group together ads with the same call to action (E.g. Open link, Shop now, Buy ticket)',
        groupName: 'Default',
        fillEmptyValues: false,
        expressions: null
      }
    ],
    [
      'thumbnailUrl',
      {
        propertyName: 'thumbnailUrl',
        name: 'Thumbnail',
        fieldType: 'MEASUREMENT',
        aggregationType: 'ANY_VALUE',
        sql: 'ADCREATIVE.THUMBNAIL_S3_KEY',
        visible: false,
        includeThumbnail: false,
        renderFormat: 'IMAGE',
        description: '',
        groupName: null,
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'largeThumbnailUrl',
      {
        propertyName: 'largeThumbnailUrl',
        name: 'Large Thumbnail',
        fieldType: 'MEASUREMENT',
        aggregationType: 'ANY_VALUE',
        sql: 'ADCREATIVE.LARGE_THUMBNAIL_S3_KEY',
        visible: false,
        includeThumbnail: false,
        renderFormat: 'IMAGE',
        description: '',
        groupName: null,
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'countAdId',
      {
        propertyName: 'countAdId',
        name: 'Ad Count',
        fieldType: 'MEASUREMENT',
        aggregationType: 'UNIQUE_COUNT',
        sql: 'AD.ID',
        visible: false,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: 'Count of unique ads',
        groupName: null,
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'spend',
      {
        propertyName: 'spend',
        name: 'Amount Spend',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'SPEND',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'Total amount spent',
        groupName: 'Performance',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'reach',
      {
        propertyName: 'reach',
        name: 'Reach',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'REACH',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: 'Total number of unique users who have seen the ad',
        groupName: 'Performance',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'impressions',
      {
        propertyName: 'impressions',
        name: 'Impressions',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'IMPRESSIONS',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description:
          'Total number of times the ad was shown, including multiple times for a single user',
        groupName: 'Performance',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'cpm',
      {
        propertyName: 'cpm',
        name: 'CPM (Cost Per Mille)',
        fieldType: 'CALCULATED',
        aggregationType: 'null',
        sql: '#spend/iff(#impressions = 0, 0.000001, #impressions)*1000',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description:
          'Cost Per Mille (Cost Per Thousand Impressions) = (total ad spend / number of impressions) * 1000',
        groupName: 'Performance',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'videoViews',
      {
        propertyName: 'videoViews',
        name: '3 second video views',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.actions:video_view',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: 'The number of video views',
        groupName: 'Video',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'thruPlays',
      {
        propertyName: 'thruPlays',
        name: 'Thruplay',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.VIDEO_15_SEC_WATCHED',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description:
          'Number of times the video was watched for 15 seconds or to completion if it is less than 15 seconds',
        groupName: 'Video',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'thruPlayCost',
      {
        propertyName: 'thruPlayCost',
        name: 'Cost per thruplay',
        fieldType: 'CALCULATED',
        aggregationType: 'null',
        sql: '#spend/iff(#thruPlays = 0, 0.000001, #thruPlays)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description:
          'Cost per thruplay. Thruplay is the number of times the video was watched for 15 seconds or to completion if it is less than 15 seconds',
        groupName: 'Video',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'thruPlayCR',
      {
        propertyName: 'thruPlayCR',
        name: 'Thruplay conversion rate',
        fieldType: 'CALCULATED',
        aggregationType: 'null',
        sql: '#thruPlays/iff(#impressions = 0, 0.000001, #impressions)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description:
          'Thruplay conversion rate. Thruplay is the number of times the video was watched for 15 seconds or to completion if it is less than 15 seconds',
        groupName: 'Video',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'video30sWatched',
      {
        propertyName: 'video30sWatched',
        name: 'Video 30s watched',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.VIDEO_30_SEC_WATCHED',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description:
          'Number of times the video was watched for 30 seconds or to completion if it is less than 30 seconds',
        groupName: 'Video',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'videoP025Watched',
      {
        propertyName: 'videoP025Watched',
        name: 'Video 25% watched',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.VIDEO_P25_WATCHED',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: 'Number of times the video was watched for 25% or more',
        groupName: 'Video',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'videoP050Watched',
      {
        propertyName: 'videoP050Watched',
        name: 'Video 50% watched',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.VIDEO_P50_WATCHED',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: 'Number of times the video was watched for 50% or more',
        groupName: 'Video',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'videoP075Watched',
      {
        propertyName: 'videoP075Watched',
        name: 'Video 75% watched',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.VIDEO_P75_WATCHED',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: 'Number of times the video was watched for 75% or more',
        groupName: 'Video',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'videoP095Watched',
      {
        propertyName: 'videoP095Watched',
        name: 'Video 95% watched',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.VIDEO_P95_WATCHED',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: 'Number of times the video was watched for 95% or more',
        groupName: 'Video',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'videoP100Watched',
      {
        propertyName: 'videoP100Watched',
        name: 'Video 100% watched',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.VIDEO_P100_WATCHED',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: 'Number of times the video was watched for 100% of its length',
        groupName: 'Video',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'thumbstop',
      {
        propertyName: 'thumbstop',
        name: 'Thumbstop',
        fieldType: 'CALCULATED',
        aggregationType: 'null',
        sql: '#videoViews/iff(#impressions = 0, 0.000001, #impressions)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description: 'Percentage of users who watch a video after seeing thumbnail',
        groupName: 'Video',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'holdPlay',
      {
        propertyName: 'holdPlay',
        name: 'Holdplay',
        fieldType: 'CALCULATED',
        aggregationType: 'null',
        sql: '#thruPlays/iff(#videoViews = 0, 0.000001, #videoViews)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description:
          'Percentage of videos that users started playing that was played least 15 seconds',
        groupName: 'Video',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'videoP025WatchedRate',
      {
        propertyName: 'videoP025WatchedRate',
        name: 'Video 25% watched rate',
        fieldType: 'CALCULATED',
        aggregationType: 'null',
        sql: '#videoP025Watched/iff(#impressions = 0, 0.000001, #impressions)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description: 'Percentage of views where user watches 25% of video',
        groupName: 'Video',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'costPerP025Watched',
      {
        propertyName: 'costPerP025Watched',
        name: 'Cost per Video 25 watched',
        fieldType: 'CALCULATED',
        aggregationType: 'null',
        sql: '#spend/iff(#videoP025Watched = 0, 0.000001, #videoP025Watched)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'Cost per views where user watched 25% or more of video',
        groupName: 'Video',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'videoP050WatchedRate',
      {
        propertyName: 'videoP050WatchedRate',
        name: 'Video 50% watched rate',
        fieldType: 'CALCULATED',
        aggregationType: 'null',
        sql: '#videoP050Watched/iff(#impressions = 0, 0.000001, #impressions)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description: 'Percentage of views where user watches 50% of video',
        groupName: 'Video',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'costPerP050Watched',
      {
        propertyName: 'costPerP050Watched',
        name: 'Cost per Video 50% watched',
        fieldType: 'CALCULATED',
        aggregationType: 'null',
        sql: '#spend/iff(#videoP050Watched = 0, 0.000001, #videoP050Watched)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'Cost per views where user watched 50% or more of video',
        groupName: 'Video',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'videoP075WatchedRate',
      {
        propertyName: 'videoP075WatchedRate',
        name: 'Video 75% watched rate',
        fieldType: 'CALCULATED',
        aggregationType: 'null',
        sql: '#videoP075Watched/iff(#impressions = 0, 0.000001, #impressions)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description: 'Percentage of views where user watches 75% of video',
        groupName: 'Video',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'costPerP075Watched',
      {
        propertyName: 'costPerP075Watched',
        name: 'Cost per Video 75% watched',
        fieldType: 'CALCULATED',
        aggregationType: 'null',
        sql: '#spend/iff(#videoP075Watched = 0, 0.000001, #videoP075Watched)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'Cost per views where user watched 75% or more of video',
        groupName: 'Video',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'videoP095WatchedRate',
      {
        propertyName: 'videoP095WatchedRate',
        name: 'Video 95% watched rate',
        fieldType: 'CALCULATED',
        aggregationType: 'null',
        sql: '#videoP095Watched/iff(#impressions = 0, 0.000001, #impressions)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description: 'Percentage of views where user watches 95% of video',
        groupName: 'Video',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'costPerP095Watched',
      {
        propertyName: 'costPerP095Watched',
        name: 'Cost per Video 95% watched',
        fieldType: 'CALCULATED',
        aggregationType: 'null',
        sql: '#spend/iff(#videoP095Watched = 0, 0.000001, #videoP095Watched)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'Cost per views where user watched 95% or more of video',
        groupName: 'Video',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'videoP100WatchedRate',
      {
        propertyName: 'videoP100WatchedRate',
        name: 'Video 100% watched rate',
        fieldType: 'CALCULATED',
        aggregationType: 'null',
        sql: '#videoP100Watched/iff(#impressions = 0, 0.000001, #impressions)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description: 'Percentage of views where user watches 100% of video',
        groupName: 'Video',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'costPerP100Watched',
      {
        propertyName: 'costPerP100Watched',
        name: 'Cost per Video 100 watched',
        fieldType: 'CALCULATED',
        aggregationType: 'null',
        sql: '#spend/iff(#videoP100Watched = 0, 0.000001, #videoP100Watched)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'Cost per views where user watched 100% or more of video',
        groupName: 'Video',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'frequency',
      {
        propertyName: 'frequency',
        name: 'Frequency',
        fieldType: 'CALCULATED',
        aggregationType: 'null',
        sql: '#impressions/iff(#reach=0, 0.000001, #reach)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'FLOAT',
        description: 'The average number of times each Accounts Center account saw your ad.',
        groupName: 'Performance',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'clicks',
      {
        propertyName: 'clicks',
        name: 'Clicks',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.clicks',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: 'The number of clicks on your ads',
        groupName: 'Performance',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'ctr',
      {
        propertyName: 'ctr',
        name: 'CTR (Click Through Rate)',
        fieldType: 'CALCULATED',
        aggregationType: 'null',
        sql: '#clicks/iff(#impressions = 0, 0.000001, #impressions)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description: 'Click Through Rate = total number of clicks / total number of impressions',
        groupName: 'Performance',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'clicksCost',
      {
        propertyName: 'clicksCost',
        name: 'CPC (Cost Per Click)',
        fieldType: 'CALCULATED',
        aggregationType: 'null',
        sql: '#spend/iff(#clicks = 0, 0.000001, #clicks)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'Cost Per Click = (cost / clicks)',
        groupName: 'Performance',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'outboundClicks',
      {
        propertyName: 'outboundClicks',
        name: 'Outbound Clicks',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.outbound_clicks:outbound_click',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: 'The number of outbound clicks',
        groupName: 'Performance',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'outboundClicksCP',
      {
        propertyName: 'outboundClicksCP',
        name: 'CPC (Cost Per Outbound Click)',
        fieldType: 'CALCULATED',
        aggregationType: 'null',
        sql: '#spend/iff(#outboundClicks = 0, 0.000001, #outboundClicks)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'Cost Per Outbound Click = total ad spend / number of outbound clicks',
        groupName: 'Performance',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'outboundClicksCTR',
      {
        propertyName: 'outboundClicksCTR',
        name: 'CTR (Outbound Click Through Rate)',
        fieldType: 'CALCULATED',
        aggregationType: 'null',
        sql: '#outboundClicks/iff(#impressions = 0, 0.000001, #impressions)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description: 'Outbound Clicks Through Rate = number of outbound clicks / impressions',
        groupName: 'Performance',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'SuperadsAdAccountCreate',
      {
        propertyName: 'SuperadsAdAccountCreate',
        name: 'SuperadsAdAccountCreate',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: "INSIGHTS.conversions['offsite_conversion.fb_pixel_custom.SuperadsAdAccountCreate']",
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'SuperadsAdAccountCreateValue',
      {
        propertyName: 'SuperadsAdAccountCreateValue',
        name: 'SuperadsAdAccountCreate value',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: "INSIGHTS.conversion_values['offsite_conversion.fb_pixel_custom.SuperadsAdAccountCreate']",
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'SuperadsAdAccountCreateCP',
      {
        propertyName: 'SuperadsAdAccountCreateCP',
        name: 'Cost per SuperadsAdAccountCreate',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#spend/iff(#SuperadsAdAccountCreate = 0, 0.0001, #SuperadsAdAccountCreate)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'SuperadsAdAccountCreateCR',
      {
        propertyName: 'SuperadsAdAccountCreateCR',
        name: 'SuperadsAdAccountCreate Conversion Rate',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#SuperadsAdAccountCreate/iff(#impressions = 0, 0.0001, #impressions)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'HAMSCallBooked',
      {
        propertyName: 'HAMSCallBooked',
        name: 'HAMS CallBooked',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: "INSIGHTS.conversions['offsite_conversion.fb_pixel_custom.HAMS CallBooked']",
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'HAMSCallBookedValue',
      {
        propertyName: 'HAMSCallBookedValue',
        name: 'HAMS CallBooked value',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: "INSIGHTS.conversion_values['offsite_conversion.fb_pixel_custom.HAMS CallBooked']",
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'HAMSCallBookedCP',
      {
        propertyName: 'HAMSCallBookedCP',
        name: 'Cost per HAMS CallBooked',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#spend/iff(#HAMSCallBooked = 0, 0.0001, #HAMSCallBooked)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'HAMSCallBookedCR',
      {
        propertyName: 'HAMSCallBookedCR',
        name: 'HAMS CallBooked Conversion Rate',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#HAMSCallBooked/iff(#impressions = 0, 0.0001, #impressions)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'purchases',
      {
        propertyName: 'purchases',
        name: 'Purchases',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: "NVL(INSIGHTS.actions:omni_purchase, NVL(INSIGHTS.actions['offsite_conversion.fb_pixel_purchase'],0)+NVL(INSIGHTS.actions['offsite_conversion.fb_pixel_purchase'],0))",
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: 'The number of purchases made on Facebook',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'purchaseCP',
      {
        propertyName: 'purchaseCP',
        name: 'Cost Per Purchase',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#spend/iff(#purchases = 0, 0.000001, #purchases)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'Cost Per Purchase = total ad spend / number of purchases made on Facebook',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'purchaseCR',
      {
        propertyName: 'purchaseCR',
        name: 'Purchase Conversion Rate',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#purchases/iff(#clicks = 0, 0.000001, #clicks)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description: 'Purchase Conversion Rate = number of purchases made on Facebook / clicks',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'averageOrderValue',
      {
        propertyName: 'averageOrderValue',
        name: 'Average purchase value',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#purchaseValue/iff(#purchases = 0, 0.000001, #purchases)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description:
          'Average purchase value. Calculated by #purchaseValue/iff(#purchases=0,1,purchases)',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'purchaseValue',
      {
        propertyName: 'purchaseValue',
        name: 'Purchase Value',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: "NVL(INSIGHTS.action_values:omni_purchase, NVL(INSIGHTS.action_values['offsite_conversion.fb_pixel_purchase'],0)+ NVL(INSIGHTS.action_values['onsite_conversion.purchase'],0))",
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'The value of all purchases',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'roas',
      {
        propertyName: 'roas',
        name: 'ROAS',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#purchaseValue/iff(#spend = 0, 0.000001, #spend)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'FLOAT',
        description: 'Return on Ad Spend = total purchase value / total ad spend',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'leads',
      {
        propertyName: 'leads',
        name: 'Leads',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: "NVL(INSIGHTS.actions:lead, INSIGHTS.actions['offsite_conversion.fb_pixel_lead'])",
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: 'The total number of offsite leads plus all On-Facebook leads',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'leadsCP',
      {
        propertyName: 'leadsCP',
        name: 'Cost Per Lead',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#spend/iff(#leads = 0, 0.000001, #leads)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'Cost Per Lead = total ad spend / total number of leads',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'leadsCR',
      {
        propertyName: 'leadsCR',
        name: 'Leads Conversion Rate',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#leads/iff(#clicks = 0, 0.000001, #clicks)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description: 'Leads Conversion Rate = total number of leads / clicks',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'leadValue',
      {
        propertyName: 'leadValue',
        name: 'Leads Value',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: "NVL(INSIGHTS.action_values:lead, INSIGHTS.action_values['offsite_conversion.fb_pixel_lead'])",
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'The value of all Offsite Leads plus all On-Facebook Leads',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'addToWishlist',
      {
        propertyName: 'addToWishlist',
        name: 'Add to Wishlist',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: "NVL(INSIGHTS.actions:omni_add_to_wishlist, NVL(INSIGHTS.actions['offsite_conversion.fb_pixel_add_to_wishlist'],0)+NVL(INSIGHTS.actions['onsite_conversion.add_to_wishlist'],0))",
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: 'The number of times items were added to wishlist',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'addToWishlistCP',
      {
        propertyName: 'addToWishlistCP',
        name: 'Cost Per Add to Cart',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#spend/iff(#addToWishlist = 0, 0.000001, #addToWishlist)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description:
          'Cost Per Add to Wishlist = total ad spend / number of times items were added to the wishlist',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'addToWishlistCR',
      {
        propertyName: 'addToWishlistCR',
        name: 'Add to Wishlist Conversion Rate',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#addToWishlist/iff(#clicks = 0, 0.000001, #clicks)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description:
          'Add to Wishlist Conversion Rate = number of times items were added to the wishlist / clicks',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'addToWishlistValue',
      {
        propertyName: 'addToWishlistValue',
        name: 'Add to Wishlist value',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: "NVL(INSIGHTS.action_values:omni_add_to_wishlist, NVL(INSIGHTS.action_values['offsite_conversion.fb_pixel_add_to_wishlist'],0)+NVL(INSIGHTS.action_values['onsite_conversion.add_to_wishlist'],0))",
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: 'The total value of add to wishlist wishlist',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'messagingConversationStarted',
      {
        propertyName: 'messagingConversationStarted',
        name: 'Messaging Conversations Started',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.actions:onsite_conversion.messaging_conversation_started_7d',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: 'The number of messaging conversations started within 7 days',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'messagingConversationStartedCP',
      {
        propertyName: 'messagingConversationStartedCP',
        name: 'Cost Per Conversation Started',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#spend/iff(#messagingConversationStarted = 0, 0.000001, #messagingConversationStarted)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description:
          'Cost Per Messaging Conversation Started = total ad spend / number of messaging conversations started within 7 days',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'messagingConversationStartedCR',
      {
        propertyName: 'messagingConversationStartedCR',
        name: 'Messaging Conversations Started Conversion Rate',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#messagingConversationStarted/iff(#clicks = 0, 0.000001, #clicks)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description:
          'Messaging Conversations Started Conversion Rate = number of messaging conversations started within 7 days / clicks',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'messagingConversationStartedValue',
      {
        propertyName: 'messagingConversationStartedValue',
        name: 'Messaging Conversations Started Value',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.action_values:onsite_conversion.messaging_conversation_started_7d',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'The value of all Messaging Conversations Started within 7 days',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'startTrials',
      {
        propertyName: 'startTrials',
        name: 'Trials Started',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.conversions:start_trial_total',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: 'The total number of trials started',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'startTrialCP',
      {
        propertyName: 'startTrialCP',
        name: 'Cost Per Start Trial',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#spend/iff(#startTrials = 0, 0.000001, #startTrials)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'Cost Per Trial Started = total ad spend / total number of trials started',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'startTrialsCR',
      {
        propertyName: 'startTrialsCR',
        name: 'Trials Started Conversion Rate',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#startTrials/iff(#clicks = 0, 0.000001, #clicks)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description: 'Trials Started Conversion Rate = total number of trials started / clicks',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'startTrialValue',
      {
        propertyName: 'startTrialValue',
        name: 'Trials Started Value',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.conversion_values:start_trial_total',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'The value of all Trials Started',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'postEngagement',
      {
        propertyName: 'postEngagement',
        name: 'Post Engagement',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.actions:post_engagement',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: 'The total post engagement',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'postEngagementCP',
      {
        propertyName: 'postEngagementCP',
        name: 'Cost Per Post Engagement',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#spend/iff(#postEngagement = 0, 0.000001, #postEngagement)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'Cost Per Post Engagement = total ad spend / total post engagement',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'postEngagementCR',
      {
        propertyName: 'postEngagementCR',
        name: 'Post Engagement Conversion Rate',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#postEngagement/iff(#clicks = 0, 0.000001, #clicks)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description: 'Post Engagement Conversion Rate = total post engagement / clicks',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'postEngagementValue',
      {
        propertyName: 'postEngagementValue',
        name: 'Post Engagement Value',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.action_values:post_engagement',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'The value of all Post Engagement',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'completedRegistration',
      {
        propertyName: 'completedRegistration',
        name: 'Completed registrations',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: "NVL(INSIGHTS.actions:omni_complete_registration, NVL(INSIGHTS.actions['offsite_conversion.fb_pixel_complete_registration'],0)+NVL(INSIGHTS.actions['onsite_conversion.add_to_complete_registration'],0))",
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: 'The number of completed registrations',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'completedRegistrationCP',
      {
        propertyName: 'completedRegistrationCP',
        name: 'Cost Per Completed Registration',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#spend/iff(#completedRegistration = 0, 0.000001, #completedRegistration)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description:
          'Cost Per Completed Registration = total ad spend / number of completed registrations',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'completedRegistrationCR',
      {
        propertyName: 'completedRegistrationCR',
        name: 'Completed Registration Conversion Rate',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#completedRegistration/iff(#clicks = 0, 0.000001, #clicks)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description:
          'Completed Registration Conversion Rate = number of completed registrations / clicks',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'completeRegistrationValue',
      {
        propertyName: 'completeRegistrationValue',
        name: 'Complete Registration Value',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: "NVL(INSIGHTS.action_values:omni_complete_registration, NVL(INSIGHTS.action_values['offsite_conversion.fb_pixel_complete_registration'],0)+NVL(INSIGHTS.action_values['onsite_conversion.add_to_complete_registration'],0))",
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'The value of all Completed Registrations',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'contacts',
      {
        propertyName: 'contacts',
        name: 'Contacts',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'NVL(INSIGHTS.conversions:contact_total, COALESCE(INSIGHTS.conversions:contact_website, 0) + COALESCE(INSIGHTS.conversions:contact_mobile_app, 0) + COALESCE(INSIGHTS.conversions:contact_offline, 0))',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: 'The total number of contacts',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'contactsCP',
      {
        propertyName: 'contactsCP',
        name: 'Cost Per Contact',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#spend/iff(#contacts = 0, 0.000001, #contacts)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'Cost Per Contact = total ad spend / total number of contacts',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'contactsCR',
      {
        propertyName: 'contactsCR',
        name: 'Contacts Conversion Rate',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#contacts/iff(#clicks = 0, 0.000001, #clicks)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description: 'Contacts Conversion Rate = total number of contacts / clicks',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'contactsValue',
      {
        propertyName: 'contactsValue',
        name: 'Contacts Value',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.conversion_values:contact_total',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'The value of all Total Contacts',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'subscribes',
      {
        propertyName: 'subscribes',
        name: 'Subscriptions',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.conversions:subscribe_total',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: 'The total number of subscriptions',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'subscribesCP',
      {
        propertyName: 'subscribesCP',
        name: 'Cost Per Subscription',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#spend/iff(#subscribes = 0, 0.000001, #subscribes)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'Cost Per Subscription = total ad spend / total number of subscriptions',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'subscribesCR',
      {
        propertyName: 'subscribesCR',
        name: 'Subscriptions Conversion Rate',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#subscribes/iff(#clicks = 0, 0.000001, #clicks)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description: 'Subscriptions Conversion Rate = total number of subscriptions / clicks',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'subscribesValue',
      {
        propertyName: 'subscribesValue',
        name: 'Subscriptions Value',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.conversion_values:subscribe_total',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'The value of all Subscriptions',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'landingPageViews',
      {
        propertyName: 'landingPageViews',
        name: 'Landing Page Views',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.actions:landing_page_view',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: 'The number of views on the landing page',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'landingPageViewsCP',
      {
        propertyName: 'landingPageViewsCP',
        name: 'Cost Per Landing Page View',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#spend/iff(#landingPageViews = 0, 0.000001, #landingPageViews)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description:
          'Cost Per Landing Page View = total ad spend / number of views on the landing page',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'landingPageViewsCR',
      {
        propertyName: 'landingPageViewsCR',
        name: 'Landing Page View Conversion Rate',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#landingPageViews/iff(#clicks = 0, 0.000001, #clicks)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description:
          'Landing Page View Conversion Rate = number of views on the landing page / clicks',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'landingPageViewsValue',
      {
        propertyName: 'landingPageViewsValue',
        name: 'Landing Page Views Value',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.action_values:landing_page_view',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'The value of all Landing Page Views',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'linkClicks',
      {
        propertyName: 'linkClicks',
        name: 'Link Clicks',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.actions:link_click',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: 'The number of link clicks',
        groupName: 'Performance',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'linkClicksCP',
      {
        propertyName: 'linkClicksCP',
        name: 'CPC (Cost Per Link Click)',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#spend/iff(#linkClicks = 0, 0.000001, #linkClicks)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'Cost Per Link Click = total ad spend / number of link clicks',
        groupName: 'Performance',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'linkClicksCTR',
      {
        propertyName: 'linkClicksCTR',
        name: 'CTR (Link Click Through rate)',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#linkClicks/iff(#impressions = 0, 0.000001, #impressions)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description: 'Link Click Through Rate = number of link clicks / impressions',
        groupName: 'Performance',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'linkClicksValue',
      {
        propertyName: 'linkClicksValue',
        name: 'Link Clicks Value',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.action_values:link_click',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'The value of all Link Clicks',
        groupName: 'Performance',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'postComments',
      {
        propertyName: 'postComments',
        name: 'Post Comments',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.actions:comment',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: 'The number of comments on posts',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'postCommentsCP',
      {
        propertyName: 'postCommentsCP',
        name: 'Cost Per Post Comment',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#spend/iff(#postComments = 0, 0.000001, #postComments)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'Cost Per Post Comment = total ad spend / number of comments on posts',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'postCommentsCR',
      {
        propertyName: 'postCommentsCR',
        name: 'Post Comment Conversion Rate',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#postComments/iff(#clicks = 0, 0.000001, #clicks)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description: 'Post Comment Conversion Rate = number of comments on posts / clicks',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'postCommentsValue',
      {
        propertyName: 'postCommentsValue',
        name: 'Post Comments Value',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.action_values:comment',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'The value of all Post Comments',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'postReactions',
      {
        propertyName: 'postReactions',
        name: 'Post Reactions',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.actions:post_reaction',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: 'The number of reactions on posts',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'postReactionsCP',
      {
        propertyName: 'postReactionsCP',
        name: 'Cost Per Post Reaction',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#spend/iff(#postReactions = 0, 0.000001, #postReactions)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'Cost Per Post Reaction = total ad spend / number of reactions on posts',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'postReactionsCR',
      {
        propertyName: 'postReactionsCR',
        name: 'Post Reactions Conversion Rate',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#postReactions/iff(#clicks = 0, 0.000001, #clicks)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description: 'Post Reactions Conversion Rate = number of reactions on posts / clicks',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'postReactionsValue',
      {
        propertyName: 'postReactionsValue',
        name: 'Post Reactions Value',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.action_values:post_reaction',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'The value of all Post Reactions',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'viewContent',
      {
        propertyName: 'viewContent',
        name: 'View Content',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: "NVL(INSIGHTS.actions:omni_view_content, NVL(INSIGHTS.actions['offsite_conversion.fb_pixel_view_content'],0)+NVL(INSIGHTS.actions['onsite_conversion.view_content'],0))",
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: 'The number of content views',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'viewContentCP',
      {
        propertyName: 'viewContentCP',
        name: 'Cost Per View Content',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#spend/iff(#viewContent = 0, 0.000001, #viewContent)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'Cost Per View Content = total ad spend / number of content views',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'viewContentCR',
      {
        propertyName: 'viewContentCR',
        name: 'View Content Conversion Rate',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#viewContent/iff(#clicks = 0, 0.000001, #clicks)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description: 'View Content Conversion Rate = number of content views / clicks',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'viewContentValue',
      {
        propertyName: 'viewContentValue',
        name: 'View Content Value',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: "NVL(INSIGHTS.action_values:omni_view_content, NVL(INSIGHTS.action_values['offsite_conversion.fb_pixel_view_content'],0)+NVL(INSIGHTS.action_values['onsite_conversion.view_content'],0))",
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'The value of all Content Views',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'submitApplications',
      {
        propertyName: 'submitApplications',
        name: 'Applications Submitted',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.conversions:submit_application_total',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: 'The total number of applications submitted',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'submitApplicationsCP',
      {
        propertyName: 'submitApplicationsCP',
        name: 'Cost Per Submit Application',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#spend/iff(#submitApplications = 0, 0.000001, #submitApplications)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description:
          'Cost Per Application Submitted = total ad spend / total number of applications submitted',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'submitApplicationsCR',
      {
        propertyName: 'submitApplicationsCR',
        name: 'Applications Submitted Conversion Rate',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#submitApplications/iff(#clicks = 0, 0.000001, #clicks)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description:
          'Applications Submitted Conversion Rate = total number of applications submitted / clicks',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'submitApplicationsValue',
      {
        propertyName: 'submitApplicationsValue',
        name: 'Applications Submitted Value',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.conversion_values:submit_application_total',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'The value of all Applications Submitted',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'SuperadsSignup',
      {
        propertyName: 'SuperadsSignup',
        name: 'SuperadsSignup',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: "INSIGHTS.conversions['offsite_conversion.fb_pixel_custom.SuperadsSignup']",
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'SuperadsSignupValue',
      {
        propertyName: 'SuperadsSignupValue',
        name: 'SuperadsSignup value',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: "INSIGHTS.conversion_values['offsite_conversion.fb_pixel_custom.SuperadsSignup']",
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'SuperadsSignupCP',
      {
        propertyName: 'SuperadsSignupCP',
        name: 'Cost per SuperadsSignup',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#spend/iff(#SuperadsSignup = 0, 0.0001, #SuperadsSignup)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'SuperadsSignupCR',
      {
        propertyName: 'SuperadsSignupCR',
        name: 'SuperadsSignup Conversion Rate',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#SuperadsSignup/iff(#impressions = 0, 0.0001, #impressions)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'adAccountcreate',
      {
        propertyName: 'adAccountcreate',
        name: 'AdAccount.create',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: "INSIGHTS.conversions['offsite_conversion.fb_pixel_custom.adAccount.create']",
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'adAccountcreateValue',
      {
        propertyName: 'adAccountcreateValue',
        name: 'AdAccount.create value',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: "INSIGHTS.conversion_values['offsite_conversion.fb_pixel_custom.adAccount.create']",
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'adAccountcreateCP',
      {
        propertyName: 'adAccountcreateCP',
        name: 'Cost per AdAccount.create',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#spend/iff(#adAccountcreate = 0, 0.0001, #adAccountcreate)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'adAccountcreateCR',
      {
        propertyName: 'adAccountcreateCR',
        name: 'AdAccount.create Conversion Rate',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#adAccountcreate/iff(#impressions = 0, 0.0001, #impressions)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'authsignupprovider',
      {
        propertyName: 'authsignupprovider',
        name: 'Auth.signup.provider',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: "INSIGHTS.conversions['offsite_conversion.fb_pixel_custom.auth.signup.provider']",
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'authsignupproviderValue',
      {
        propertyName: 'authsignupproviderValue',
        name: 'Auth.signup.provider value',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: "INSIGHTS.conversion_values['offsite_conversion.fb_pixel_custom.auth.signup.provider']",
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'authsignupproviderCP',
      {
        propertyName: 'authsignupproviderCP',
        name: 'Cost per Auth.signup.provider',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#spend/iff(#authsignupprovider = 0, 0.0001, #authsignupprovider)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'authsignupproviderCR',
      {
        propertyName: 'authsignupproviderCR',
        name: 'Auth.signup.provider Conversion Rate',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#authsignupprovider/iff(#impressions = 0, 0.0001, #impressions)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'postShares',
      {
        propertyName: 'postShares',
        name: 'Post Shares',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.actions:post',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: 'The number of times posts have been shared',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'postShareCP',
      {
        propertyName: 'postShareCP',
        name: 'Cost Per Post Share',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#spend/iff(#postShares = 0, 0.000001, #postShares)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description:
          'Cost Per Post Share = total ad spend / number of times posts have been shared',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'postSharesCR',
      {
        propertyName: 'postSharesCR',
        name: 'Post Shares Conversion Rate',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#postShares/iff(#clicks = 0, 0.000001, #clicks)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description:
          'Post Shares Conversion Rate = number of times posts have been shared / clicks',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'postSharesValue',
      {
        propertyName: 'postSharesValue',
        name: 'Post Shares Value',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.action_values:post',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'The value of all Post Shares',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'initiatedCheckouts',
      {
        propertyName: 'initiatedCheckouts',
        name: 'Initiated checkouts',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: "NVL(INSIGHTS.actions:omni_initiate_checkout, NVL(INSIGHTS.actions['offsite_conversion.fb_pixel_initiate_checkout'],0)+NVL(INSIGHTS.actions['onsite_conversion.initiate_checkout'],0))",
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: 'The number of checkouts initiated',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'initiatedCheckoutsCP',
      {
        propertyName: 'initiatedCheckoutsCP',
        name: 'Cost Per Initiated Checkout',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#spend/iff(#initiatedCheckouts = 0, 0.000001, #initiatedCheckouts)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'Cost Per Initiated Checkout = total ad spend / number of checkouts initiated',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'initiatedCheckoutsCR',
      {
        propertyName: 'initiatedCheckoutsCR',
        name: 'Initiated Checkout Conversion Rate',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#initiatedCheckouts/iff(#clicks = 0, 0.000001, #clicks)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description: 'Initiated Checkout Conversion Rate = number of checkouts initiated / clicks',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'initiatedCheckoutsValue',
      {
        propertyName: 'initiatedCheckoutsValue',
        name: 'Initiated Checkout Value',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: "NVL(INSIGHTS.action_values:omni_initiate_checkout, NVL(INSIGHTS.action_values['offsite_conversion.fb_pixel_initiate_checkout'],0)+NVL(INSIGHTS.action_values['onsite_conversion.initiate_checkout'],0))",
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'The value of all Initiated Checkouts',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'call_booked_50',
      {
        propertyName: 'call_booked_50',
        name: 'Call Booked 50+',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: "INSIGHTS.conversions['offsite_conversion.fb_pixel_custom.call_booked_50+']",
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'call_booked_50Value',
      {
        propertyName: 'call_booked_50Value',
        name: 'Call Booked 50+ value',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: "INSIGHTS.conversion_values['offsite_conversion.fb_pixel_custom.call_booked_50+']",
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'call_booked_50CP',
      {
        propertyName: 'call_booked_50CP',
        name: 'Cost per Call Booked 50+',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#spend/iff(#call_booked_50 = 0, 0.0001, #call_booked_50)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'call_booked_50CR',
      {
        propertyName: 'call_booked_50CR',
        name: 'Call Booked 50+ Conversion Rate',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#call_booked_50/iff(#impressions = 0, 0.0001, #impressions)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'pageEngagement',
      {
        propertyName: 'pageEngagement',
        name: 'Page Engagement',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.actions:page_engagement',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: 'The total page engagement',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'pageEngagementCP',
      {
        propertyName: 'pageEngagementCP',
        name: 'Cost Per Page Engagement',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#spend/iff(#pageEngagement = 0, 0.000001, #pageEngagement)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'Cost Per Page Engagement = total ad spend / total page engagement',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'pageEngagementCR',
      {
        propertyName: 'pageEngagementCR',
        name: 'Page Engagement Conversion Rate',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#pageEngagement/iff(#clicks = 0, 0.000001, #clicks)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description: 'Page Engagement Conversion Rate = total page engagement / clicks',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'pageEngagementValue',
      {
        propertyName: 'pageEngagementValue',
        name: 'Page Engagement Value',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.action_values:page_engagement',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'The value of all Page Engagement',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'messagingFirstReply',
      {
        propertyName: 'messagingFirstReply',
        name: 'New Messaging Conversations',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.actions:onsite_conversion.messaging_first_reply',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: 'The number of first replies in new messaging conversations',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'messagingFirstReplyCP',
      {
        propertyName: 'messagingFirstReplyCP',
        name: 'Cost Per New Messaging Conversation ',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#spend/iff(#messagingFirstReply = 0, 0.000001, #messagingFirstReply)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description:
          'Cost Per New Messaging Conversation = total ad spend / number of first replies in new messaging conversations',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'messagingFirstReplyCR',
      {
        propertyName: 'messagingFirstReplyCR',
        name: 'New Messaging Conversations Conversion Rate',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#messagingFirstReply/iff(#clicks = 0, 0.000001, #clicks)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description:
          'New Messaging Conversations Conversion Rate = number of first replies in new messaging conversations / clicks',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'messagingFirstReplyValue',
      {
        propertyName: 'messagingFirstReplyValue',
        name: 'New Messaging Conversations Value',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.action_values:onsite_conversion.messaging_first_reply',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'The value of all first replies in New Messaging Conversations',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'QualityLead',
      {
        propertyName: 'QualityLead',
        name: 'QualityLead',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: "INSIGHTS.conversions['offsite_conversion.fb_pixel_custom.QualityLead']",
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'QualityLeadValue',
      {
        propertyName: 'QualityLeadValue',
        name: 'QualityLead value',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: "INSIGHTS.conversion_values['offsite_conversion.fb_pixel_custom.QualityLead']",
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'QualityLeadCP',
      {
        propertyName: 'QualityLeadCP',
        name: 'Cost per QualityLead',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#spend/iff(#QualityLead = 0, 0.0001, #QualityLead)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'QualityLeadCR',
      {
        propertyName: 'QualityLeadCR',
        name: 'QualityLead Conversion Rate',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#QualityLead/iff(#impressions = 0, 0.0001, #impressions)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'pageLikes',
      {
        propertyName: 'pageLikes',
        name: 'Page Likes',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.actions:like',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: 'The number of likes on the page',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'pageLikesCP',
      {
        propertyName: 'pageLikesCP',
        name: 'Cost Per Page Like',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#spend/iff(#pageLikes = 0, 0.000001, #pageLikes)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'Cost Per Page Like = total ad spend / number of likes on the page',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'pageLikesCR',
      {
        propertyName: 'pageLikesCR',
        name: 'Page Like Conversion Rate',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#pageLikes/iff(#clicks = 0, 0.000001, #clicks)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description: 'Page Like Conversion Rate = number of likes on the page / clicks',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'pageLikesValue',
      {
        propertyName: 'pageLikesValue',
        name: 'Page Likes Value',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: 'INSIGHTS.action_values:like',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: 'The value of all Page Likes',
        groupName: 'Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'signup',
      {
        propertyName: 'signup',
        name: 'Signup',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: "INSIGHTS.conversions['offsite_conversion.fb_pixel_custom.signup']",
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'signupValue',
      {
        propertyName: 'signupValue',
        name: 'Signup value',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: "INSIGHTS.conversion_values['offsite_conversion.fb_pixel_custom.signup']",
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'signupCP',
      {
        propertyName: 'signupCP',
        name: 'Cost per Signup',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#spend/iff(#signup = 0, 0.0001, #signup)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'signupCR',
      {
        propertyName: 'signupCR',
        name: 'Signup Conversion Rate',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#signup/iff(#impressions = 0, 0.0001, #impressions)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'SpotifyClick',
      {
        propertyName: 'SpotifyClick',
        name: 'SpotifyClick',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: "INSIGHTS.conversions['offsite_conversion.fb_pixel_custom.SpotifyClick']",
        visible: true,
        includeThumbnail: false,
        renderFormat: 'NUMBER',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'SpotifyClickValue',
      {
        propertyName: 'SpotifyClickValue',
        name: 'SpotifyClick value',
        fieldType: 'MEASUREMENT',
        aggregationType: 'SUM',
        sql: "INSIGHTS.conversion_values['offsite_conversion.fb_pixel_custom.SpotifyClick']",
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'SpotifyClickCP',
      {
        propertyName: 'SpotifyClickCP',
        name: 'Cost per SpotifyClick',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#spend/iff(#SpotifyClick = 0, 0.0001, #SpotifyClick)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'MONEY',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'SpotifyClickCR',
      {
        propertyName: 'SpotifyClickCR',
        name: 'SpotifyClick Conversion Rate',
        fieldType: 'CALCULATED',
        aggregationType: null,
        sql: '#SpotifyClick/iff(#impressions = 0, 0.0001, #impressions)',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'PERCENTAGE',
        description: '',
        groupName: 'Custom Conversion',
        fillEmptyValues: null,
        expressions: null
      }
    ],
    [
      'customAudience type',
      {
        propertyName: 'customAudience type',
        name: 'Audience Type',
        fieldType: 'CUSTOM_DIMENSION',
        aggregationType: null,
        sql: '',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'STRING',
        description: '',
        groupName: 'Custom',
        fillEmptyValues: null,
        expressions: [
          {
            type: 'GROUP_EXPRESSION',
            groupName: 'Lookalikes',
            rules: [
              {
                adAccountId: '76f447be-fa93-499e-adfe-7d7760fe708a',
                operator: 'AND',
                conditions: [
                  {
                    propertyName: 'adsetName',
                    operator: 'CONTAINS',
                    value: 'LAL'
                  }
                ]
              }
            ]
          },
          {
            type: 'GROUP_EXPRESSION',
            groupName: 'Customer List',
            rules: [
              {
                adAccountId: '76f447be-fa93-499e-adfe-7d7760fe708a',
                operator: 'AND',
                conditions: [
                  {
                    propertyName: 'adsetName',
                    operator: 'CONTAINS',
                    value: 'CB'
                  }
                ]
              }
            ]
          }
        ]
      }
    ],
    [
      'customGeo',
      {
        propertyName: 'customGeo',
        name: 'Geo',
        fieldType: 'CUSTOM_DIMENSION',
        aggregationType: null,
        sql: '',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'STRING',
        description: '',
        groupName: 'Custom',
        fillEmptyValues: null,
        expressions: [
          {
            type: 'GROUP_EXPRESSION',
            groupName: 'Main Countries',
            rules: [
              {
                adAccountId: '76f447be-fa93-499e-adfe-7d7760fe708a',
                operator: 'AND',
                conditions: [
                  {
                    propertyName: 'adsetName',
                    operator: 'CONTAINS',
                    value: 'MC'
                  }
                ]
              }
            ]
          },
          {
            type: 'GROUP_EXPRESSION',
            groupName: 'New Markets',
            rules: [
              {
                adAccountId: '76f447be-fa93-499e-adfe-7d7760fe708a',
                operator: 'AND',
                conditions: [
                  {
                    propertyName: 'adsetName',
                    operator: 'CONTAINS',
                    value: 'NM'
                  }
                ]
              }
            ]
          }
        ]
      }
    ],
    [
      'customAi',
      {
        propertyName: 'customAi',
        name: 'AI',
        fieldType: 'CUSTOM_DIMENSION',
        aggregationType: null,
        sql: '',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'STRING',
        description: '',
        groupName: 'Custom',
        fillEmptyValues: null,
        expressions: [
          {
            type: 'GROUP_EXPRESSION',
            groupName: 'Direct Mention',
            rules: [
              {
                adAccountId: '76f447be-fa93-499e-adfe-7d7760fe708a',
                operator: 'OR',
                conditions: [
                  {
                    propertyName: 'adName',
                    operator: 'CONTAINS',
                    value: 'AI'
                  },
                  {
                    propertyName: 'adName',
                    operator: 'CONTAINS',
                    value: 'therapy'
                  }
                ]
              }
            ]
          },
          {
            type: 'GROUP_EXPRESSION',
            groupName: 'Indirect Mention',
            rules: [
              {
                adAccountId: '76f447be-fa93-499e-adfe-7d7760fe708a',
                operator: 'AND',
                conditions: [
                  {
                    propertyName: 'adName',
                    operator: 'CONTAINS',
                    value: 'armsd'
                  }
                ]
              }
            ]
          },
          {
            type: 'GROUP_EXPRESSION',
            groupName: 'No Mention',
            rules: [
              {
                adAccountId: '76f447be-fa93-499e-adfe-7d7760fe708a',
                operator: 'OR',
                conditions: [
                  {
                    propertyName: 'adName',
                    operator: 'NOT_CONTAINS',
                    value: 'AI'
                  },
                  {
                    propertyName: 'adName',
                    operator: 'NOT_CONTAINS',
                    value: 'therapy'
                  },
                  {
                    propertyName: 'adName',
                    operator: 'NOT_CONTAINS',
                    value: 'armsd'
                  }
                ]
              }
            ]
          }
        ]
      }
    ],
    [
      'customAi campaign',
      {
        propertyName: 'customAi campaign',
        name: 'AI Campaign',
        fieldType: 'CUSTOM_DIMENSION',
        aggregationType: null,
        sql: '',
        visible: true,
        includeThumbnail: false,
        renderFormat: 'STRING',
        description: '',
        groupName: 'Custom',
        fillEmptyValues: null,
        expressions: [
          {
            type: 'GROUP_EXPRESSION',
            groupName: 'AI Ads',
            rules: [
              {
                adAccountId: '76f447be-fa93-499e-adfe-7d7760fe708a',
                operator: 'AND',
                conditions: [
                  {
                    propertyName: 'adName',
                    operator: 'CONTAINS',
                    value: '_AIC'
                  }
                ]
              }
            ]
          },
          {
            type: 'GROUP_EXPRESSION',
            groupName: 'Regular Ads',
            rules: [
              {
                adAccountId: '76f447be-fa93-499e-adfe-7d7760fe708a',
                operator: 'AND',
                conditions: [
                  {
                    propertyName: 'adName',
                    operator: 'NOT_CONTAINS',
                    value: '_AIC'
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  ])
};
