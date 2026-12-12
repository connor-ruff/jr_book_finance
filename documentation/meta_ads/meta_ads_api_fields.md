# Meta Marketing API: Available Fields Reference

> Generated from the `facebook_business` Python SDK (targets API **v27.0**) by `TMP/gen-meta-fields-doc.py`. Our exploration script calls **v21.0**, so a few fields here may not exist yet on v21.0 (the API returns an error naming the field if so). Meta publishes no OpenAPI spec and the `?metadata=1` introspection returns nothing for these objects (tested 2026-12-07), so the SDK is the closest machine-readable contract. Field *descriptions* live in Meta's web reference: https://developers.facebook.com/docs/marketing-api/reference/

Types: `list<X>` is an array, `string`/`int`/`bool`/`datetime` are scalars, and capitalized names (e.g. `AdCreative`, `Targeting`) are nested objects that you can expand with `field{subfield,...}` syntax. Money amounts come back as **strings in the currency's minor unit** (e.g. cents) for budget fields.


---

## How requests work (applies to everything below)

Base URL: `https://graph.facebook.com/{version}/` with `access_token=...`.

| Want | Request | Notes |
|---|---|---|
| List campaigns | `GET act_{id}/campaigns?fields=...&limit=100` | Paginated: follow `paging.next`. |
| List ad sets | `GET act_{id}/adsets?fields=...` | Also `GET {campaign_id}/adsets`. |
| List ads | `GET act_{id}/ads?fields=...` | Also `GET {adset_id}/ads`, `GET {campaign_id}/ads`. |
| One object | `GET {object_id}?fields=...` | Works for any campaign, ad set, ad ID. |
| Metrics | `GET act_{id}/insights?level=...&fields=...&time_increment=1&time_range=...` | Also exists on `{campaign_id}/insights`, `{adset_id}/insights`, `{ad_id}/insights`. |
| Account info | `GET act_{id}?fields=...` | Currency, timezone, etc. |

- **Only fields you name in `fields=` are returned** (plus `id`). There's no "give me everything" switch, so
  the lists below are menus to choose from.
- **Filtering** lists: `filtering=[{"field":"effective_status","operator":"IN","value":["ACTIVE","PAUSED"]}]`.
  By default, some listings **hide archived/deleted objects**; set `effective_status` explicitly to include them.
- **Nested fields**: `fields=id,name,creative{id,object_story_spec,thumbnail_url}`.
- **Pagination**: `limit` + `paging.cursors.after`/`paging.next`.
- **Async reports**: big insights pulls can use `POST act_{id}/insights` (async job) then poll the report run ID.


---

## Ad Account

**Request:** `GET act_{id}?fields=...`. Useful for currency, timezone, spend caps.

**77 fields:**

| Field | Type |
|---|---|
| `account_id` | `string` |
| `account_status` | `unsigned int` |
| `ad_account_promotable_objects` | `AdAccountPromotableObjects` |
| `age` | `float` |
| `agency_client_declaration` | `AgencyClientDeclaration` |
| `all_capabilities` | `list<string>` |
| `amount_spent` | `string` |
| `attribution_spec` | `list<AttributionSpec>` |
| `balance` | `string` |
| `brand_safety_content_filter_levels` | `list<string>` |
| `business` | `Business` |
| `business_city` | `string` |
| `business_country_code` | `string` |
| `business_name` | `string` |
| `business_state` | `string` |
| `business_street` | `string` |
| `business_street2` | `string` |
| `business_zip` | `string` |
| `can_create_brand_lift_study` | `bool` |
| `capabilities` | `list<string>` |
| `created_time` | `datetime` |
| `currency` | `string` |
| `custom_audience_info` | `CustomAudienceGroup` |
| `default_dsa_beneficiary` | `string` |
| `default_dsa_payor` | `string` |
| `disable_reason` | `unsigned int` |
| `end_advertiser` | `string` |
| `end_advertiser_name` | `string` |
| `existing_customers` | `list<string>` |
| `expired_funding_source_details` | `FundingSourceDetails` |
| `extended_credit_invoice_group` | `ExtendedCreditInvoiceGroup` |
| `failed_delivery_checks` | `list<DeliveryCheck>` |
| `fb_entity` | `unsigned int` |
| `funding_source` | `string` |
| `funding_source_details` | `FundingSourceDetails` |
| `has_migrated_permissions` | `bool` |
| `has_page_authorized_adaccount` | `bool` |
| `id` | `string` |
| `io_number` | `string` |
| `is_attribution_spec_system_default` | `bool` |
| `is_ba_skip_delayed_eligible` | `bool` |
| `is_direct_deals_enabled` | `bool` |
| `is_in_3ds_authorization_enabled_market` | `bool` |
| `is_notifications_enabled` | `bool` |
| `is_personal` | `unsigned int` |
| `is_prepay_account` | `bool` |
| `is_tax_id_required` | `bool` |
| `liable_address` | `CRMAddress` |
| `line_numbers` | `list<int>` |
| `marketing_messages_settings` | `AdAccountMarketingMessagesSettings` |
| `media_agency` | `string` |
| `min_campaign_group_spend_cap` | `string` |
| `min_daily_budget` | `unsigned int` |
| `name` | `string` |
| `offsite_clo_signal_status` | `int` |
| `offsite_pixels_tos_accepted` | `bool` |
| `opportunity_score` | `float` |
| `opportunity_score_weight` | `int` |
| `owner` | `string` |
| `owner_business` | `Business` |
| `partner` | `string` |
| `rf_spec` | `ReachFrequencySpec` |
| `send_bill_to_address` | `CRMAddress` |
| `show_checkout_experience` | `bool` |
| `sold_to_address` | `CRMAddress` |
| `spend_cap` | `string` |
| `tax_id` | `string` |
| `tax_id_status` | `unsigned int` |
| `tax_id_type` | `string` |
| `timezone_id` | `unsigned int` |
| `timezone_name` | `string` |
| `timezone_offset_hours_utc` | `float` |
| `tos_accepted` | `map<string, int>` |
| `user_access_expire_time` | `datetime` |
| `user_tasks` | `list<string>` |
| `user_tos_accepted` | `map<string, int>` |
| `viewable_business` | `Business` |

---

## Campaign

**Request:** `GET act_{id}/campaigns?fields=...`

**54 fields:**

| Field | Type |
|---|---|
| `account_id` | `string` |
| `adbatch` | `list<Object>` |
| `adlabels` | `list<AdLabel>` |
| `advantage_state_info` | `AdCampaignGroupAdvantageState` |
| `bid_constraints` | `AdCampaignGroupBidConstraints` |
| `bid_strategy` | `BidStrategy` |
| `boosted_object_id` | `string` |
| `brand_lift_studies` | `list<AdStudy>` |
| `budget_rebalance_flag` | `bool` |
| `budget_remaining` | `string` |
| `budget_schedule_specs` | `list<Object>` |
| `buying_type` | `string` |
| `campaign_group_active_time` | `string` |
| `can_create_brand_lift_study` | `bool` |
| `can_use_spend_cap` | `bool` |
| `configured_status` | `ConfiguredStatus` |
| `created_time` | `datetime` |
| `daily_budget` | `string` |
| `effective_status` | `EffectiveStatus` |
| `execution_options` | `list<ExecutionOptions>` |
| `frequency_control_specs` | `list<AdCampaignFrequencyControlSpecs>` |
| `has_secondary_skadnetwork_reporting` | `bool` |
| `id` | `string` |
| `is_adset_budget_sharing_enabled` | `bool` |
| `is_budget_schedule_enabled` | `bool` |
| `is_direct_send_campaign` | `bool` |
| `is_message_campaign` | `bool` |
| `is_meta_moment_maker_enabled` | `bool` |
| `is_pca_unified` | `bool` |
| `is_reels_trending_ads_enabled` | `bool` |
| `is_skadnetwork_attribution` | `bool` |
| `issues_info` | `list<AdCampaignIssuesInfo>` |
| `iterative_split_test_configs` | `list<Object>` |
| `last_budget_toggling_time` | `datetime` |
| `lifetime_budget` | `string` |
| `name` | `string` |
| `objective` | `string` |
| `pacing_type` | `list<string>` |
| `primary_attribution` | `string` |
| `promoted_object` | `AdPromotedObject` |
| `recommendations` | `list<AdRecommendation>` |
| `smart_promotion_type` | `string` |
| `source_campaign` | `Campaign` |
| `source_campaign_id` | `string` |
| `source_recommendation_type` | `string` |
| `special_ad_categories` | `list<string>` |
| `special_ad_category` | `string` |
| `special_ad_category_country` | `list<string>` |
| `spend_cap` | `string` |
| `start_time` | `datetime` |
| `status` | `Status` |
| `stop_time` | `datetime` |
| `topline_id` | `string` |
| `updated_time` | `datetime` |

**Allowed `objective` values** (21): `APP_INSTALLS`, `BRAND_AWARENESS`, `CONVERSIONS`, `EVENT_RESPONSES`, `LEAD_GENERATION`, `LINK_CLICKS`, `LOCAL_AWARENESS`, `MESSAGES`, `OFFER_CLAIMS`, `OUTCOME_APP_PROMOTION`, `OUTCOME_AWARENESS`, `OUTCOME_ENGAGEMENT`, `OUTCOME_LEADS`, `OUTCOME_SALES`, `OUTCOME_TRAFFIC`, `PAGE_LIKES`, `POST_ENGAGEMENT`, `PRODUCT_CATALOG_SALES`, `REACH`, `STORE_VISITS`, `VIDEO_VIEWS`


**Allowed `status` values** (4): `ACTIVE`, `ARCHIVED`, `DELETED`, `PAUSED`


**Allowed `effective_status` values** (6): `ACTIVE`, `ARCHIVED`, `DELETED`, `IN_PROCESS`, `PAUSED`, `WITH_ISSUES`


**Allowed `bid_strategy` values** (4): `COST_CAP`, `LOWEST_COST_WITHOUT_CAP`, `LOWEST_COST_WITH_BID_CAP`, `LOWEST_COST_WITH_MIN_ROAS`


---

## Ad Set

**Request:** `GET act_{id}/adsets?fields=...`

**86 fields:**

| Field | Type |
|---|---|
| `account_id` | `string` |
| `ad_set_goal` | `AdCampaignGoal` |
| `adlabels` | `list<AdLabel>` |
| `adset_schedule` | `list<DayPart>` |
| `anchor_event_attribution_window_days` | `int` |
| `asset_feed_id` | `string` |
| `attribution_count_type` | `string` |
| `attribution_spec` | `list<AttributionSpec>` |
| `automatic_manual_state` | `string` |
| `bid_adjustments` | `AdBidAdjustments` |
| `bid_amount` | `unsigned int` |
| `bid_constraints` | `AdCampaignBidConstraint` |
| `bid_info` | `map<string, unsigned int>` |
| `bid_strategy` | `BidStrategy` |
| `billing_event` | `BillingEvent` |
| `brand_safety_config` | `BrandSafetyCampaignConfig` |
| `budget_remaining` | `string` |
| `campaign` | `Campaign` |
| `campaign_active_time` | `string` |
| `campaign_attribution` | `string` |
| `campaign_id` | `string` |
| `configured_status` | `ConfiguredStatus` |
| `created_time` | `datetime` |
| `creative_diversity_label` | `list<string>` |
| `creative_diversity_score` | `list<string>` |
| `creative_sequence` | `list<string>` |
| `creative_sequence_repetition_pattern` | `string` |
| `daily_budget` | `string` |
| `daily_min_spend_target` | `string` |
| `daily_spend_cap` | `string` |
| `destination_type` | `string` |
| `dsa_beneficiary` | `string` |
| `dsa_payor` | `string` |
| `effective_status` | `EffectiveStatus` |
| `end_time` | `datetime` |
| `existing_customer_budget_percentage` | `unsigned int` |
| `frequency_control_specs` | `list<AdCampaignFrequencyControlSpecs>` |
| `full_funnel_exploration_mode` | `string` |
| `id` | `string` |
| `instagram_user_id` | `string` |
| `is_ba_skip_delayed_eligible` | `bool` |
| `is_budget_schedule_enabled` | `bool` |
| `is_dc_follow_optimized` | `bool` |
| `is_dynamic_creative` | `bool` |
| `is_incremental_attribution_enabled` | `bool` |
| `is_organic_ad_joint_optimized` | `bool` |
| `is_sequenced_conversion_creation` | `bool` |
| `issues_info` | `list<AdCampaignIssuesInfo>` |
| `learning_stage_info` | `AdCampaignLearningStageInfo` |
| `lifetime_budget` | `string` |
| `lifetime_imps` | `int` |
| `lifetime_min_spend_target` | `string` |
| `lifetime_spend_cap` | `string` |
| `live_video_ad_campaign_config` | `LiveVideoAdCampaignConfig` |
| `low_creative_reach` | `list<string>` |
| `max_budget_spend_percentage` | `string` |
| `min_budget_spend_percentage` | `string` |
| `multi_event_conversion_attribution_window_seconds` | `int` |
| `multi_optimization_goal_weight` | `string` |
| `name` | `string` |
| `optimization_goal` | `OptimizationGoal` |
| `optimization_sub_event` | `string` |
| `pacing_type` | `list<string>` |
| `placement_soft_opt_out` | `PlacementSoftOptOut` |
| `promoted_object` | `AdPromotedObject` |
| `recommendations` | `list<AdRecommendation>` |
| `recurring_budget_semantics` | `bool` |
| `regional_regulated_categories` | `list<string>` |
| `regional_regulation_identities` | `RegionalRegulationIdentities` |
| `relative_value` | `string` |
| `review_feedback` | `string` |
| `rf_prediction_id` | `string` |
| `source_adset` | `AdSet` |
| `source_adset_id` | `string` |
| `special_ad_categories` | `list<string>` |
| `start_time` | `datetime` |
| `status` | `Status` |
| `targeting` | `Targeting` |
| `targeting_optimization_types` | `list<map<string, int>>` |
| `time_based_ad_rotation_id_blocks` | `list<list<int>>` |
| `time_based_ad_rotation_intervals` | `list<unsigned int>` |
| `trending_topics_spec` | `TrendingTopicsSpec` |
| `updated_time` | `datetime` |
| `use_new_app_click` | `bool` |
| `value_rule_set_id` | `string` |
| `value_rules_applied` | `bool` |

**Allowed `optimization_goal` values** (33): `ADVERTISER_SILOED_VALUE`, `AD_RECALL_LIFT`, `APP_INSTALLS`, `APP_INSTALLS_AND_OFFSITE_CONVERSIONS`, `AUTOMATIC_OBJECTIVE`, `CONVERSATIONS`, `DERIVED_EVENTS`, `ENGAGED_PAGE_VIEWS`, `ENGAGED_USERS`, `EVENT_RESPONSES`, `IMPRESSIONS`, `IN_APP_VALUE`, `LANDING_PAGE_VIEWS`, `LEAD_GENERATION`, `LINK_CLICKS`, `MEANINGFUL_CALL_ATTEMPT`, `MESSAGING_APPOINTMENT_CONVERSION`, `MESSAGING_DEEP_CONVERSATION_AND_FOLLOW`, `MESSAGING_PURCHASE_CONVERSION`, `NONE`, `OFFSITE_CONVERSIONS`, `PAGE_LIKES`, `POST_ENGAGEMENT`, `PROFILE_AND_PAGE_ENGAGEMENT`, `PROFILE_VISIT`, `QUALITY_CALL`, `QUALITY_LEAD`, `REACH`, `REMINDERS_SET`, `SUBSCRIBERS`, `THRUPLAY`, `VALUE`, `VISIT_INSTAGRAM_PROFILE`


**Allowed `billing_event` values** (11): `APP_INSTALLS`, `CLICKS`, `IMPRESSIONS`, `LINK_CLICKS`, `LISTING_INTERACTION`, `NONE`, `OFFER_CLAIMS`, `PAGE_LIKES`, `POST_ENGAGEMENT`, `PURCHASE`, `THRUPLAY`


**Allowed `effective_status` values** (7): `ACTIVE`, `ARCHIVED`, `CAMPAIGN_PAUSED`, `DELETED`, `IN_PROCESS`, `PAUSED`, `WITH_ISSUES`


---

## Ad

**Request:** `GET act_{id}/ads?fields=...`

**50 fields:**

| Field | Type |
|---|---|
| `account_id` | `string` |
| `ad_active_time` | `string` |
| `ad_review_feedback` | `AdgroupReviewFeedback` |
| `ad_schedule_end_time` | `datetime` |
| `ad_schedule_start_time` | `datetime` |
| `adlabels` | `list<AdLabel>` |
| `adset` | `AdSet` |
| `adset_id` | `string` |
| `adset_spec` | `AdSet` |
| `audience_id` | `string` |
| `bid_amount` | `int` |
| `bid_info` | `map<string, unsigned int>` |
| `bid_type` | `BidType` |
| `campaign` | `Campaign` |
| `campaign_id` | `string` |
| `configured_status` | `ConfiguredStatus` |
| `conversion_domain` | `string` |
| `conversion_specs` | `list<ConversionActionQuery>` |
| `created_time` | `datetime` |
| `creative` | `AdCreative` |
| `creative_asset_groups_spec` | `AdCreativeAssetGroupsSpec` |
| `creative_audience_pairing_persona` | `CreativeAudiencePairingPersona` |
| `creative_automation_spec` | `AdCreativeAutomationSpec` |
| `dataset_split_specs` | `list<map>` |
| `date_format` | `string` |
| `demolink_hash` | `string` |
| `display_sequence` | `int` |
| `draft_adgroup_id` | `string` |
| `effective_status` | `EffectiveStatus` |
| `engagement_audience` | `bool` |
| `execution_options` | `list<ExecutionOptions>` |
| `failed_delivery_checks` | `list<DeliveryCheck>` |
| `filename` | `file` |
| `id` | `string` |
| `include_demolink_hashes` | `bool` |
| `issues_info` | `list<AdgroupIssuesInfo>` |
| `last_updated_by_app_id` | `string` |
| `name` | `string` |
| `placement` | `Placement` |
| `preview_shareable_link` | `string` |
| `priority` | `unsigned int` |
| `recommendations` | `list<AdRecommendation>` |
| `source_ad` | `Ad` |
| `source_ad_id` | `string` |
| `special_ad_categories` | `list<string>` |
| `status` | `Status` |
| `targeting` | `Targeting` |
| `tracking_and_conversion_with_defaults` | `TrackingAndConversionWithDefaults` |
| `tracking_specs` | `list<ConversionActionQuery>` |
| `updated_time` | `datetime` |

**Allowed `effective_status` values** (12): `ACTIVE`, `ADSET_PAUSED`, `ARCHIVED`, `CAMPAIGN_PAUSED`, `DELETED`, `DISAPPROVED`, `IN_PROCESS`, `PAUSED`, `PENDING_BILLING_INFO`, `PENDING_REVIEW`, `PREAPPROVED`, `WITH_ISSUES`


---

## Insights (metrics)

**Request:** `GET act_{id}/insights` (or on a campaign/ad set/ad ID).

**Request parameters** (these shape the report; they're not fields):

| Parameter | Purpose |
|---|---|
| `level` | Row granularity: `account`, `campaign`, `adset`, `ad`. |
| `time_increment` | `1` = daily rows; `7` = weekly buckets; `monthly`; `all_days` (one row for the whole range, the default). |
| `date_preset` | e.g. `yesterday`, `last_7d`, `last_30d`, `maximum`. See list below. |
| `time_range` | `{"since":"YYYY-MM-DD","until":"YYYY-MM-DD"}`, an alternative to `date_preset`. |
| `fields` | Which metrics/IDs to return (the table below). |
| `breakdowns` | Split rows by a dimension (country, age, placement...). See list below. |
| `action_breakdowns` | Split the `actions` array by e.g. `action_type`. |
| `action_attribution_windows` | e.g. `1d_click`, `7d_click`, `1d_view`. |
| `filtering` | Restrict rows, e.g. by campaign ID or name. |
| `use_unified_attribution_setting` | Use the ad set's own attribution settings. |

**237 fields available:**

| Field | Type |
|---|---|
| `account_currency` | `string` |
| `account_id` | `string` |
| `account_name` | `string` |
| `action_values` | `list<AdsActionStats>` |
| `actions` | `list<AdsActionStats>` |
| `ad_click_actions` | `list<AdsActionStats>` |
| `ad_id` | `string` |
| `ad_impression_actions` | `list<AdsActionStats>` |
| `ad_name` | `string` |
| `adset_end` | `string` |
| `adset_id` | `string` |
| `adset_name` | `string` |
| `adset_start` | `string` |
| `advanced_actions_28d_view` | `list<AdsActionStats>` |
| `advanced_reach_1d_lookback` | `string` |
| `advanced_reach_28d_lookback` | `string` |
| `advanced_reach_7d_lookback` | `string` |
| `age_targeting` | `string` |
| `aggregated_play_time_per_reach` | `list<AdsActionStats>` |
| `anchor_event_attribution_setting` | `string` |
| `anchor_events_performance_indicator` | `string` |
| `attribution_setting` | `string` |
| `auction_bid` | `string` |
| `auction_competitiveness` | `string` |
| `auction_max_competitor_bid` | `string` |
| `average_purchases_conversion_value` | `list<AdsActionStats>` |
| `buying_type` | `string` |
| `campaign_id` | `string` |
| `campaign_name` | `string` |
| `canvas_avg_view_percent` | `string` |
| `canvas_avg_view_time` | `string` |
| `catalog_segment_actions` | `list<AdsActionStats>` |
| `catalog_segment_value` | `list<AdsActionStats>` |
| `catalog_segment_value_mobile_purchase_roas` | `list<AdsActionStats>` |
| `catalog_segment_value_omni_purchase_roas` | `list<AdsActionStats>` |
| `catalog_segment_value_website_purchase_roas` | `list<AdsActionStats>` |
| `clicks` | `string` |
| `configurable_attribution_action` | `list<AdsActionStats>` |
| `configurable_attribution_actionvalue` | `list<AdsActionStats>` |
| `configurable_audience_overlap_reach` | `list<AdsActionStats>` |
| `configurable_audience_overlap_with_conv_action` | `string` |
| `configurable_audience_overlap_with_conv_converters` | `string` |
| `configurable_audience_overlap_with_conv_exposure_cost` | `string` |
| `configurable_audience_overlap_with_conv_exposure_impressions` | `string` |
| `configurable_audience_overlap_with_conv_exposure_reach` | `string` |
| `configurable_creative_format_performance_adset_count` | `string` |
| `configurable_creative_format_performance_clicks` | `string` |
| `configurable_creative_format_performance_conversions` | `string` |
| `configurable_creative_format_performance_converters` | `string` |
| `configurable_creative_format_performance_impressions` | `string` |
| `configurable_creative_format_performance_spend` | `string` |
| `configurable_placement_ptc_conversions` | `string` |
| `configurable_placement_ptc_converters` | `string` |
| `configurable_placement_ptc_reach` | `string` |
| `configurable_reachbyfrequency_action` | `list<AdsActionStats>` |
| `configurable_reachbyfrequency_impressions_cost` | `string` |
| `configurable_reachbyfrequency_impressions_count` | `string` |
| `configurable_reachbyfrequency_reach` | `string` |
| `conversion_lead_rate` | `list<AdsActionStats>` |
| `conversion_leads` | `list<AdsActionStats>` |
| `conversion_rate_ranking` | `string` |
| `conversion_values` | `list<AdsActionStats>` |
| `conversions` | `list<AdsActionStats>` |
| `converted_product_app_custom_event_fb_mobile_purchase` | `list<AdsActionStats>` |
| `converted_product_app_custom_event_fb_mobile_purchase_value` | `list<AdsActionStats>` |
| `converted_product_offline_purchase` | `list<AdsActionStats>` |
| `converted_product_offline_purchase_value` | `list<AdsActionStats>` |
| `converted_product_omni_purchase` | `list<AdsActionStats>` |
| `converted_product_omni_purchase_values` | `list<AdsActionStats>` |
| `converted_product_quantity` | `list<AdsActionStats>` |
| `converted_product_value` | `list<AdsActionStats>` |
| `converted_product_website_pixel_purchase` | `list<AdsActionStats>` |
| `converted_product_website_pixel_purchase_value` | `list<AdsActionStats>` |
| `converted_promoted_product_app_custom_event_fb_mobile_purchase` | `list<AdsActionStats>` |
| `converted_promoted_product_app_custom_event_fb_mobile_purchase_value` | `list<AdsActionStats>` |
| `converted_promoted_product_offline_purchase` | `list<AdsActionStats>` |
| `converted_promoted_product_offline_purchase_value` | `list<AdsActionStats>` |
| `converted_promoted_product_omni_purchase` | `list<AdsActionStats>` |
| `converted_promoted_product_omni_purchase_values` | `list<AdsActionStats>` |
| `converted_promoted_product_quantity` | `list<AdsActionStats>` |
| `converted_promoted_product_value` | `list<AdsActionStats>` |
| `converted_promoted_product_website_pixel_purchase` | `list<AdsActionStats>` |
| `converted_promoted_product_website_pixel_purchase_value` | `list<AdsActionStats>` |
| `cost_per_15_sec_video_view` | `list<AdsActionStats>` |
| `cost_per_2_sec_continuous_video_view` | `list<AdsActionStats>` |
| `cost_per_6_sec_video_view` | `list<AdsActionStats>` |
| `cost_per_action_type` | `list<AdsActionStats>` |
| `cost_per_ad_click` | `list<AdsActionStats>` |
| `cost_per_conversion` | `list<AdsActionStats>` |
| `cost_per_conversion_lead` | `list<AdsActionStats>` |
| `cost_per_dda_countby_convs` | `string` |
| `cost_per_estimated_ad_recallers` | `string` |
| `cost_per_inline_link_click` | `string` |
| `cost_per_inline_post_engagement` | `string` |
| `cost_per_message_delivered` | `string` |
| `cost_per_mmp_credited_install` | `list<AdsActionStats>` |
| `cost_per_objective_result` | `list<Object>` |
| `cost_per_one_thousand_ad_impression` | `list<AdsActionStats>` |
| `cost_per_outbound_click` | `list<AdsActionStats>` |
| `cost_per_result` | `list<Object>` |
| `cost_per_thruplay` | `list<AdsActionStats>` |
| `cost_per_unique_action_type` | `list<AdsActionStats>` |
| `cost_per_unique_click` | `string` |
| `cost_per_unique_conversion` | `list<AdsActionStats>` |
| `cost_per_unique_inline_link_click` | `string` |
| `cost_per_unique_outbound_click` | `list<AdsActionStats>` |
| `cpc` | `string` |
| `cpm` | `string` |
| `cpp` | `string` |
| `created_time` | `string` |
| `creative_diversity_data` | `list<Object>` |
| `creative_diversity_label` | `string` |
| `creative_diversity_score` | `string` |
| `creative_fatigue_summary` | `list<Object>` |
| `creative_fatigued_ads` | `list<Object>` |
| `creative_media_type` | `string` |
| `ctr` | `string` |
| `date_start` | `string` |
| `date_stop` | `string` |
| `dda_countby_convs` | `string` |
| `dda_results` | `list<Object>` |
| `engagement_rate_ranking` | `string` |
| `estimated_ad_recall_rate` | `string` |
| `estimated_ad_recall_rate_lower_bound` | `string` |
| `estimated_ad_recall_rate_upper_bound` | `string` |
| `estimated_ad_recallers` | `string` |
| `estimated_ad_recallers_lower_bound` | `string` |
| `estimated_ad_recallers_upper_bound` | `string` |
| `frequency` | `string` |
| `full_view_impressions` | `string` |
| `full_view_reach` | `string` |
| `gender_targeting` | `string` |
| `impressions` | `string` |
| `inline_link_click_ctr` | `string` |
| `inline_link_clicks` | `string` |
| `inline_post_engagement` | `string` |
| `instagram_profile_follow` | `string` |
| `instagram_profile_visits` | `string` |
| `instagram_upcoming_event_reminders_set` | `string` |
| `instant_experience_clicks_to_open` | `string` |
| `instant_experience_clicks_to_start` | `string` |
| `instant_experience_outbound_clicks` | `list<AdsActionStats>` |
| `interactive_component_tap` | `list<AdsActionStats>` |
| `labels` | `string` |
| `landing_page_view_actions_per_link_click` | `string` |
| `landing_page_view_per_link_click` | `string` |
| `landing_page_view_per_purchase_rate` | `string` |
| `link_clicks_per_results` | `list<Object>` |
| `location` | `string` |
| `marketing_messages_click_rate_benchmark` | `string` |
| `marketing_messages_cost_per_delivered` | `string` |
| `marketing_messages_cost_per_link_btn_click` | `string` |
| `marketing_messages_delivered` | `string` |
| `marketing_messages_delivery_rate` | `string` |
| `marketing_messages_link_btn_click` | `string` |
| `marketing_messages_link_btn_click_rate` | `string` |
| `marketing_messages_media_view_rate` | `string` |
| `marketing_messages_phone_call_btn_click_rate` | `string` |
| `marketing_messages_quick_reply_btn_click` | `string` |
| `marketing_messages_quick_reply_btn_click_rate` | `string` |
| `marketing_messages_read` | `string` |
| `marketing_messages_read_rate` | `string` |
| `marketing_messages_read_rate_benchmark` | `string` |
| `marketing_messages_sent` | `string` |
| `marketing_messages_spend` | `string` |
| `marketing_messages_spend_currency` | `string` |
| `messages_delivered` | `string` |
| `messages_delivered_ctr` | `string` |
| `mmp_credited_install` | `list<AdsActionStats>` |
| `mobile_app_purchase_roas` | `list<AdsActionStats>` |
| `msa_seller_budget` | `int` |
| `multi_event_conversion_attribution_setting` | `string` |
| `objective` | `string` |
| `objective_result_rate` | `list<Object>` |
| `objective_results` | `list<Object>` |
| `onsite_conversion_messaging_detected_purchase_deduped` | `list<AdsActionStats>` |
| `opportunity_score_l4` | `string` |
| `optimization_goal` | `string` |
| `outbound_clicks` | `list<AdsActionStats>` |
| `outbound_clicks_ctr` | `list<AdsActionStats>` |
| `place_page_name` | `string` |
| `playable_average_game_length` | `string` |
| `playable_game_start_rate` | `string` |
| `product_group_retailer_id` | `string` |
| `product_retailer_id` | `string` |
| `product_views` | `string` |
| `purchase_per_landing_page_view` | `string` |
| `purchase_roas` | `list<AdsActionStats>` |
| `purchases_per_link_click` | `string` |
| `qualifying_question_qualify_answer_rate` | `string` |
| `quality_ranking` | `string` |
| `reach` | `string` |
| `read_rate` | `string` |
| `result_rate` | `list<Object>` |
| `result_values_performance_indicator` | `string` |
| `results` | `list<Object>` |
| `shop_clicks` | `string` |
| `shops_assisted_purchases` | `string` |
| `social_spend` | `string` |
| `spend` | `string` |
| `total_card_view` | `string` |
| `total_postbacks` | `string` |
| `total_postbacks_detailed` | `list<AdsActionStats>` |
| `total_postbacks_detailed_v4` | `list<AdsActionStats>` |
| `unique_actions` | `list<AdsActionStats>` |
| `unique_clicks` | `string` |
| `unique_conversions` | `list<AdsActionStats>` |
| `unique_ctr` | `string` |
| `unique_inline_link_click_ctr` | `string` |
| `unique_inline_link_clicks` | `string` |
| `unique_link_clicks_ctr` | `string` |
| `unique_outbound_clicks` | `list<AdsActionStats>` |
| `unique_outbound_clicks_ctr` | `list<AdsActionStats>` |
| `unique_video_continuous_2_sec_watched_actions` | `list<AdsActionStats>` |
| `unique_video_view_15_sec` | `list<AdsActionStats>` |
| `updated_time` | `string` |
| `video_15_sec_watched_actions` | `list<AdsActionStats>` |
| `video_30_sec_watched_actions` | `list<AdsActionStats>` |
| `video_6_sec_watched_actions` | `list<AdsActionStats>` |
| `video_avg_time_watched_actions` | `list<AdsActionStats>` |
| `video_continuous_2_sec_watched_actions` | `list<AdsActionStats>` |
| `video_p100_watched_actions` | `list<AdsActionStats>` |
| `video_p25_watched_actions` | `list<AdsActionStats>` |
| `video_p50_watched_actions` | `list<AdsActionStats>` |
| `video_p75_watched_actions` | `list<AdsActionStats>` |
| `video_p95_watched_actions` | `list<AdsActionStats>` |
| `video_play_actions` | `list<AdsActionStats>` |
| `video_play_curve_actions` | `list<AdsHistogramStats>` |
| `video_play_retention_0_to_15s_actions` | `list<AdsHistogramStats>` |
| `video_play_retention_20_to_60s_actions` | `list<AdsHistogramStats>` |
| `video_play_retention_graph_actions` | `list<AdsHistogramStats>` |
| `video_thruplay_watched_actions` | `list<AdsActionStats>` |
| `video_time_watched_actions` | `list<AdsActionStats>` |
| `video_view_per_impression` | `list<AdsActionStats>` |
| `website_ctr` | `list<AdsActionStats>` |
| `website_purchase_roas` | `list<AdsActionStats>` |
| `wish_bid` | `string` |

**Allowed `date_preset` values** (20): `data_maximum`, `last_14d`, `last_28d`, `last_30d`, `last_3d`, `last_7d`, `last_90d`, `last_month`, `last_quarter`, `last_week_mon_sun`, `last_week_sun_sat`, `last_year`, `maximum`, `this_month`, `this_quarter`, `this_week_mon_today`, `this_week_sun_today`, `this_year`, `today`, `yesterday`


**Allowed `breakdowns` values** (100): `ad_extension_domain`, `ad_extension_url`, `ad_format_asset`, `affiliate_click_region`, `affiliate_link_url`, `age`, `app_id`, `body_asset`, `breakdown_ad_objective`, `breakdown_reporting_ad_id`, `call_to_action_asset`, `coarse_conversion_value`, `comscore_market`, `conversion_destination`, `country`, `creative_automation_asset_id`, `creative_fingerprint_details`, `creative_format_classification`, `creative_media_type_breakdown`, `creative_relaxation_asset_type`, `crm_advertiser_l12_territory_ids`, `crm_advertiser_subvertical_id`, `crm_advertiser_vertical_id`, `crm_ult_advertiser_id`, `description_asset`, `device_platform`, `dma`, `existing_post_id`, `fidelity_type`, `flexible_format_asset_type`, `frequency_value`, `gen_ai_asset_type`, `gender`, `hourly_stats_aggregated_by_advertiser_time_zone`, `hourly_stats_aggregated_by_audience_time_zone`, `hsid`, `image_asset`, `impression_device`, `impression_view_time_advertiser_hour_v2`, `instagram_ads_follow_type`, `instagram_ads_instagram_media_product_type`, `instagram_ads_time_since_creation_bucket`, `internal_campaign_id`, `is_auto_advance`, `is_conversion_id_modeled`, `is_rendered_as_delayed_skip_ad`, `landing_destination`, `link_url_asset`, `marketing_messages_btn_name`, `mdsa_landing_destination`, `media_asset_url`, `media_creator`, `media_destination_url`, `media_format`, `media_id`, `media_origin_url`, `media_text_content`, `media_type`, `mmm`, `msa_seller_name`, `overlap_segment`, `pa_creator_ig_handle`, `place_page_id`, `placement_path`, `platform_position`, `postback_sequence_index`, `product_brand_breakdown`, `product_category_breakdown`, `product_custom_label_0_breakdown`, `product_custom_label_1_breakdown`, `product_custom_label_2_breakdown`, `product_custom_label_3_breakdown`, `product_custom_label_4_breakdown`, `product_group_content_id_breakdown`, `product_id`, `publisher_platform`, `purchased_brand`, `purchased_category`, `redownload`, `reels_trending_topic`, `region`, `rta_ugc_topic`, `rule_set_id`, `rule_set_name`, `signal_source`, `signal_source_bucket`, `skan_campaign_id`, `skan_conversion_id`, `skan_version`, `sot_attribution_model_type`, `sot_attribution_window`, `sot_channel`, `sot_event_type`, `sot_source`, `standard_event_content_type`, `title_asset`, `user_persona_id`, `user_persona_name`, `video_asset`, `zip`


**Allowed `action_breakdowns` values** (16): `action_canvas_component_name`, `action_carousel_card_id`, `action_carousel_card_name`, `action_destination`, `action_device`, `action_reaction`, `action_target_id`, `action_type`, `action_video_sound`, `action_video_type`, `conversion_destination`, `is_business_ai_assisted`, `matched_persona_id`, `matched_persona_name`, `signal_source_bucket`, `standard_event_content_type`


**Allowed `level` values** (4): `account`, `ad`, `adset`, `campaign`


**Allowed `action_attribution_windows` values** (26): `1d_click`, `1d_ev`, `1d_sequenced`, `1d_view`, `28d_click`, `28d_sequenced`, `28d_view`, `28d_view_all_conversions`, `28d_view_first_conversion`, `7d_click`, `7d_sequenced`, `7d_view`, `7d_view_all_conversions`, `7d_view_first_conversion`, `custom`, `dda`, `default`, `incrementality`, `incrementality_all_conversions`, `incrementality_first_conversion`, `skan_click`, `skan_click_second_postback`, `skan_click_third_postback`, `skan_view`, `skan_view_second_postback`, `skan_view_third_postback`


**Notes on insights:**
- Not every `breakdowns` value can combine with every other, or with every field. The API errors when you
  pick an invalid combination.
- Fields like `actions`, `outbound_clicks`, `video_*` are **arrays of `{action_type, value}`** objects, not scalars.
- Numeric metrics come back as **strings**.
- Rows only exist for days where the object had delivery.
- Recent days get restated for a while after they happen.

