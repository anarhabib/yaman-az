
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  
  "graphql_public": {
          Tables: {
            [_ in never]: never
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "graphql":
{ Args: { "extensions"?: Json,"operationName"?: string,"query"?: string,"variables"?: Json }; Returns: Json
                           }
          }
          Enums: {
            [_ in never]: never
          }
          CompositeTypes: {
            [_ in never]: never
          }
        },"public": {
          Tables: {
            "admin_audit_log": {
                  Row: {
                    "action": string,"actor_id": string | null,"after": Json | null,"before": Json | null,"created_at": string,"entity": string,"entity_id": string | null,"id": number
                  }
                  ComputedFields: never
                  Insert: {
                    "action": string,"actor_id"?: string | null,"after"?: Json | null,"before"?: Json | null,"created_at"?: string,"entity": string,"entity_id"?: string | null,"id"?: never
                  }
                  Update: {
                    "action"?: string,"actor_id"?: string | null,"after"?: Json | null,"before"?: Json | null,"created_at"?: string,"entity"?: string,"entity_id"?: string | null,"id"?: never
                  }
                  Relationships: [
                    
                  ]
                },"bonus_accounts": {
                  Row: {
                    "created_at": string,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"user_id": string
                  }
                  Update: {
                    "created_at"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "bonus_accounts_user_id_fkey"
      columns: ["user_id"]
isOneToOne: true
      referencedRelation: "bonus_balances"
      referencedColumns: ["user_id"]
    },{
      foreignKeyName: "bonus_accounts_user_id_fkey"
      columns: ["user_id"]
isOneToOne: true
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"bonus_ledger": {
                  Row: {
                    "actor_id": string | null,"amount": number,"created_at": string,"expires_at": string | null,"id": number,"idempotency_key": string,"order_id": string | null,"reason": string | null,"redemption_id": string | null,"rule_id": number | null,"type": string,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "actor_id"?: string | null,"amount": number,"created_at"?: string,"expires_at"?: string | null,"id"?: never,"idempotency_key": string,"order_id"?: string | null,"reason"?: string | null,"redemption_id"?: string | null,"rule_id"?: number | null,"type": string,"user_id": string
                  }
                  Update: {
                    "actor_id"?: string | null,"amount"?: number,"created_at"?: string,"expires_at"?: string | null,"id"?: never,"idempotency_key"?: string,"order_id"?: string | null,"reason"?: string | null,"redemption_id"?: string | null,"rule_id"?: number | null,"type"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "bonus_ledger_order_id_fkey"
      columns: ["order_id"]
isOneToOne: false
      referencedRelation: "orders"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "bonus_ledger_redemption_id_fkey"
      columns: ["redemption_id"]
isOneToOne: false
      referencedRelation: "redemption_requests"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "bonus_ledger_rule_id_fkey"
      columns: ["rule_id"]
isOneToOne: false
      referencedRelation: "bonus_rules"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "bonus_ledger_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "bonus_balances"
      referencedColumns: ["user_id"]
    },{
      foreignKeyName: "bonus_ledger_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"bonus_lot_consumptions": {
                  Row: {
                    "amount": number,"id": number,"ledger_id": number,"lot_id": number
                  }
                  ComputedFields: never
                  Insert: {
                    "amount": number,"id"?: never,"ledger_id": number,"lot_id": number
                  }
                  Update: {
                    "amount"?: number,"id"?: never,"ledger_id"?: number,"lot_id"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "bonus_lot_consumptions_ledger_id_fkey"
      columns: ["ledger_id"]
isOneToOne: false
      referencedRelation: "bonus_ledger"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "bonus_lot_consumptions_ledger_id_fkey"
      columns: ["ledger_id"]
isOneToOne: false
      referencedRelation: "bonus_lots"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "bonus_lot_consumptions_lot_id_fkey"
      columns: ["lot_id"]
isOneToOne: false
      referencedRelation: "bonus_ledger"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "bonus_lot_consumptions_lot_id_fkey"
      columns: ["lot_id"]
isOneToOne: false
      referencedRelation: "bonus_lots"
      referencedColumns: ["id"]
    }
                  ]
                },"bonus_rules": {
                  Row: {
                    "created_at": string,"created_by": string | null,"earn_percent": number,"effective_from": string,"id": number,"max_spend_percent": number,"valid_months": number
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"created_by"?: string | null,"earn_percent": number,"effective_from"?: string,"id"?: never,"max_spend_percent": number,"valid_months": number
                  }
                  Update: {
                    "created_at"?: string,"created_by"?: string | null,"earn_percent"?: number,"effective_from"?: string,"id"?: never,"max_spend_percent"?: number,"valid_months"?: number
                  }
                  Relationships: [
                    
                  ]
                },"countries": {
                  Row: {
                    "code": string,"region": string
                  }
                  ComputedFields: never
                  Insert: {
                    "code": string,"region": string
                  }
                  Update: {
                    "code"?: string,"region"?: string
                  }
                  Relationships: [
                    
                  ]
                },"customer_qr": {
                  Row: {
                    "created_at": string,"id": string,"renewed_at": string,"token": string,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"id"?: string,"renewed_at"?: string,"token": string,"user_id": string
                  }
                  Update: {
                    "created_at"?: string,"id"?: string,"renewed_at"?: string,"token"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "customer_qr_user_id_fkey"
      columns: ["user_id"]
isOneToOne: true
      referencedRelation: "bonus_balances"
      referencedColumns: ["user_id"]
    },{
      foreignKeyName: "customer_qr_user_id_fkey"
      columns: ["user_id"]
isOneToOne: true
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"exchange_rates": {
                  Row: {
                    "currency": string,"rate_to_azn": number,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "currency": string,"rate_to_azn": number,"updated_at"?: string
                  }
                  Update: {
                    "currency"?: string,"rate_to_azn"?: number,"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"info_page_translations": {
                  Row: {
                    "body": string,"locale": string,"page_id": string,"title": string
                  }
                  ComputedFields: never
                  Insert: {
                    "body"?: string,"locale": string,"page_id": string,"title": string
                  }
                  Update: {
                    "body"?: string,"locale"?: string,"page_id"?: string,"title"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "info_page_translations_page_id_fkey"
      columns: ["page_id"]
isOneToOne: false
      referencedRelation: "info_pages"
      referencedColumns: ["id"]
    }
                  ]
                },"info_pages": {
                  Row: {
                    "id": string,"slug": string,"sort_order": number,"status": string
                  }
                  ComputedFields: never
                  Insert: {
                    "id"?: string,"slug": string,"sort_order"?: number,"status"?: string
                  }
                  Update: {
                    "id"?: string,"slug"?: string,"sort_order"?: number,"status"?: string
                  }
                  Relationships: [
                    
                  ]
                },"news": {
                  Row: {
                    "id": string,"image_path": string | null,"published_at": string,"slug": string,"status": string
                  }
                  ComputedFields: never
                  Insert: {
                    "id"?: string,"image_path"?: string | null,"published_at"?: string,"slug": string,"status"?: string
                  }
                  Update: {
                    "id"?: string,"image_path"?: string | null,"published_at"?: string,"slug"?: string,"status"?: string
                  }
                  Relationships: [
                    
                  ]
                },"news_translations": {
                  Row: {
                    "body": string,"locale": string,"news_id": string,"title": string
                  }
                  ComputedFields: never
                  Insert: {
                    "body"?: string,"locale": string,"news_id": string,"title": string
                  }
                  Update: {
                    "body"?: string,"locale"?: string,"news_id"?: string,"title"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "news_translations_news_id_fkey"
      columns: ["news_id"]
isOneToOne: false
      referencedRelation: "news"
      referencedColumns: ["id"]
    }
                  ]
                },"order_status_history": {
                  Row: {
                    "actor_id": string | null,"created_at": string,"from_status": string | null,"id": number,"order_id": string,"to_status": string
                  }
                  ComputedFields: never
                  Insert: {
                    "actor_id"?: string | null,"created_at"?: string,"from_status"?: string | null,"id"?: never,"order_id": string,"to_status": string
                  }
                  Update: {
                    "actor_id"?: string | null,"created_at"?: string,"from_status"?: string | null,"id"?: never,"order_id"?: string,"to_status"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "order_status_history_order_id_fkey"
      columns: ["order_id"]
isOneToOne: false
      referencedRelation: "orders"
      referencedColumns: ["id"]
    }
                  ]
                },"orders": {
                  Row: {
                    "amount_due": number | null,"bonus_applied": number,"client_hash": string,"contact_name": string,"created_at": string,"currency": string,"customer_id": string | null,"departure_id": string,"email": string | null,"end_date": string,"exchange_rate": number | null,"id": string,"idempotency_key": string,"payment_status": string,"persons": number,"phone": string | null,"start_date": string,"status": string,"subtotal": number,"subtotal_azn": number | null,"tour_titles": NonNullable<Json>
                  }
                  ComputedFields: never
                  Insert: {
                    "amount_due"?: number | null,"bonus_applied"?: number,"client_hash": string,"contact_name": string,"created_at"?: string,"currency": string,"customer_id"?: string | null,"departure_id": string,"email"?: string | null,"end_date": string,"exchange_rate"?: number | null,"id"?: string,"idempotency_key": string,"payment_status"?: string,"persons": number,"phone"?: string | null,"start_date": string,"status"?: string,"subtotal": number,"subtotal_azn"?: number | null,"tour_titles": NonNullable<Json>
                  }
                  Update: {
                    "amount_due"?: number | null,"bonus_applied"?: number,"client_hash"?: string,"contact_name"?: string,"created_at"?: string,"currency"?: string,"customer_id"?: string | null,"departure_id"?: string,"email"?: string | null,"end_date"?: string,"exchange_rate"?: number | null,"id"?: string,"idempotency_key"?: string,"payment_status"?: string,"persons"?: number,"phone"?: string | null,"start_date"?: string,"status"?: string,"subtotal"?: number,"subtotal_azn"?: number | null,"tour_titles"?: NonNullable<Json>
                  }
                  Relationships: [
                    {
      foreignKeyName: "orders_customer_id_fkey"
      columns: ["customer_id"]
isOneToOne: false
      referencedRelation: "bonus_balances"
      referencedColumns: ["user_id"]
    },{
      foreignKeyName: "orders_customer_id_fkey"
      columns: ["customer_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "orders_departure_id_fkey"
      columns: ["departure_id"]
isOneToOne: false
      referencedRelation: "tour_departures"
      referencedColumns: ["id"]
    }
                  ]
                },"partner_members": {
                  Row: {
                    "created_at": string,"partner_id": string,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"partner_id": string,"user_id": string
                  }
                  Update: {
                    "created_at"?: string,"partner_id"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "partner_members_partner_id_fkey"
      columns: ["partner_id"]
isOneToOne: false
      referencedRelation: "partners"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "partner_members_user_id_fkey"
      columns: ["user_id"]
isOneToOne: true
      referencedRelation: "bonus_balances"
      referencedColumns: ["user_id"]
    },{
      foreignKeyName: "partner_members_user_id_fkey"
      columns: ["user_id"]
isOneToOne: true
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"partners": {
                  Row: {
                    "created_at": string,"id": string,"is_active": boolean,"name": string,"reimbursement_percent": number,"type": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"id"?: string,"is_active"?: boolean,"name": string,"reimbursement_percent"?: number,"type": string
                  }
                  Update: {
                    "created_at"?: string,"id"?: string,"is_active"?: boolean,"name"?: string,"reimbursement_percent"?: number,"type"?: string
                  }
                  Relationships: [
                    
                  ]
                },"payments": {
                  Row: {
                    "amount": number,"created_at": string,"id": string,"order_id": string,"provider": string,"provider_ref": string,"status": string
                  }
                  ComputedFields: never
                  Insert: {
                    "amount": number,"created_at"?: string,"id"?: string,"order_id": string,"provider": string,"provider_ref": string,"status"?: string
                  }
                  Update: {
                    "amount"?: number,"created_at"?: string,"id"?: string,"order_id"?: string,"provider"?: string,"provider_ref"?: string,"status"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "payments_order_id_fkey"
      columns: ["order_id"]
isOneToOne: false
      referencedRelation: "orders"
      referencedColumns: ["id"]
    }
                  ]
                },"profiles": {
                  Row: {
                    "created_at": string,"full_name": string,"id": string,"is_active": boolean,"locale": string,"phone": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"full_name"?: string,"id": string,"is_active"?: boolean,"locale"?: string,"phone"?: string | null
                  }
                  Update: {
                    "created_at"?: string,"full_name"?: string,"id"?: string,"is_active"?: boolean,"locale"?: string,"phone"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"redemption_requests": {
                  Row: {
                    "amount": number,"attempts": number,"code_hash": string | null,"code_shown_at": string | null,"confirmed_at": string | null,"created_at": string,"created_by": string,"customer_id": string,"expires_at": string,"id": string,"idempotency_key": string,"partner_id": string,"reimbursement_percent": number,"status": string
                  }
                  ComputedFields: never
                  Insert: {
                    "amount": number,"attempts"?: number,"code_hash"?: string | null,"code_shown_at"?: string | null,"confirmed_at"?: string | null,"created_at"?: string,"created_by": string,"customer_id": string,"expires_at"?: string,"id"?: string,"idempotency_key": string,"partner_id": string,"reimbursement_percent": number,"status"?: string
                  }
                  Update: {
                    "amount"?: number,"attempts"?: number,"code_hash"?: string | null,"code_shown_at"?: string | null,"confirmed_at"?: string | null,"created_at"?: string,"created_by"?: string,"customer_id"?: string,"expires_at"?: string,"id"?: string,"idempotency_key"?: string,"partner_id"?: string,"reimbursement_percent"?: number,"status"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "redemption_requests_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "bonus_balances"
      referencedColumns: ["user_id"]
    },{
      foreignKeyName: "redemption_requests_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "redemption_requests_customer_id_fkey"
      columns: ["customer_id"]
isOneToOne: false
      referencedRelation: "bonus_balances"
      referencedColumns: ["user_id"]
    },{
      foreignKeyName: "redemption_requests_customer_id_fkey"
      columns: ["customer_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "redemption_requests_partner_id_fkey"
      columns: ["partner_id"]
isOneToOne: false
      referencedRelation: "partners"
      referencedColumns: ["id"]
    }
                  ]
                },"tour_departures": {
                  Row: {
                    "currency": string,"end_date": string,"id": string,"price": number,"start_date": string,"tour_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "currency": string,"end_date": string,"id"?: string,"price": number,"start_date": string,"tour_id": string
                  }
                  Update: {
                    "currency"?: string,"end_date"?: string,"id"?: string,"price"?: number,"start_date"?: string,"tour_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "tour_departures_tour_id_fkey"
      columns: ["tour_id"]
isOneToOne: false
      referencedRelation: "tours"
      referencedColumns: ["id"]
    }
                  ]
                },"tour_images": {
                  Row: {
                    "id": string,"path": string,"sort_order": number,"tour_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "id"?: string,"path": string,"sort_order"?: number,"tour_id": string
                  }
                  Update: {
                    "id"?: string,"path"?: string,"sort_order"?: number,"tour_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "tour_images_tour_id_fkey"
      columns: ["tour_id"]
isOneToOne: false
      referencedRelation: "tours"
      referencedColumns: ["id"]
    }
                  ]
                },"tour_translations": {
                  Row: {
                    "excluded": (string)[],"included": (string)[],"locale": string,"summary": string,"title": string,"tour_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "excluded"?: (string)[],"included"?: (string)[],"locale": string,"summary"?: string,"title": string,"tour_id": string
                  }
                  Update: {
                    "excluded"?: (string)[],"included"?: (string)[],"locale"?: string,"summary"?: string,"title"?: string,"tour_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "tour_translations_tour_id_fkey"
      columns: ["tour_id"]
isOneToOne: false
      referencedRelation: "tours"
      referencedColumns: ["id"]
    }
                  ]
                },"tours": {
                  Row: {
                    "country_code": string,"created_at": string,"hotel_name": string,"hotel_stars": number,"id": string,"is_featured": boolean,"slug": string,"status": string
                  }
                  ComputedFields: never
                  Insert: {
                    "country_code": string,"created_at"?: string,"hotel_name": string,"hotel_stars": number,"id"?: string,"is_featured"?: boolean,"slug": string,"status"?: string
                  }
                  Update: {
                    "country_code"?: string,"created_at"?: string,"hotel_name"?: string,"hotel_stars"?: number,"id"?: string,"is_featured"?: boolean,"slug"?: string,"status"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "tours_country_code_fkey"
      columns: ["country_code"]
isOneToOne: false
      referencedRelation: "countries"
      referencedColumns: ["code"]
    }
                  ]
                },"user_roles": {
                  Row: {
                    "created_at": string,"role": Database["public"]['Enums']["app_role"],"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"role"?: Database["public"]['Enums']["app_role"],"user_id": string
                  }
                  Update: {
                    "created_at"?: string,"role"?: Database["public"]['Enums']["app_role"],"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "user_roles_user_id_fkey"
      columns: ["user_id"]
isOneToOne: true
      referencedRelation: "bonus_balances"
      referencedColumns: ["user_id"]
    },{
      foreignKeyName: "user_roles_user_id_fkey"
      columns: ["user_id"]
isOneToOne: true
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                }
          }
          Views: {
            "bonus_balances": {
                  Row: {
                    "balance": number | null,"next_expiry": string | null,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                           "balance"?: never,"next_expiry"?: never,"user_id"?: string | null
                         }
                        Update: {
                           "balance"?: never,"next_expiry"?: never,"user_id"?: string | null
                         }
                        Relationships: [
                    
                  ]
                },"bonus_lots": {
                  Row: {
                    "created_at": string,"expires_at": string | null,"granted": number,"id": number,"is_expired": boolean | null,"order_id": string | null,"remaining": number | null,"type": string,"user_id": string
                  }
                  ComputedFields: never
                  Relationships: [
                    {
      foreignKeyName: "bonus_ledger_order_id_fkey"
      columns: ["order_id"]
isOneToOne: false
      referencedRelation: "orders"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "bonus_ledger_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "bonus_balances"
      referencedColumns: ["user_id"]
    },{
      foreignKeyName: "bonus_ledger_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                }
          }
          Functions: {
            "add_partner_member":
{ Args: { "actor": string,"member_email": string,"target_partner": string }; Returns: string
                           },
"adjust_bonus":
{ Args: { "actor": string,"amount": number,"reason": string,"request_key": string,"target_user": string }; Returns: number
                           },
"admin_partner_report":
{ Args: { "actor": string,"from_day": string,"target": string,"to_day": string }; Returns: {
              "amount": number,"confirmed_at": string,"customer_name": string,"reimbursement": number,"reimbursement_percent": number
            }[]
                           },
"apply_order_bonus":
{ Args: { "actor": string,"amount": number,"target": string }; Returns: undefined
                           },
"cancel_order":
{ Args: { "actor": string,"target": string }; Returns: undefined
                           },
"cancel_redemption":
{ Args: { "actor": string,"target": string }; Returns: undefined
                           },
"complete_order":
{ Args: { "actor": string,"target": string }; Returns: undefined
                           },
"confirm_order":
{ Args: { "actor": string,"rate"?: number,"target": string }; Returns: undefined
                           },
"confirm_redemption":
{ Args: { "actor": string,"code": string,"target": string }; Returns: {
              "outcome": string,"tries_left": number
            }[]
                           },
"create_order":
{ Args: { "payload": Json }; Returns: string
                           },
"create_redemption":
{ Args: { "actor": string,"amount": number,"lookup_token": string,"request_key": string }; Returns: string
                           },
"expire_bonuses":
{ Args: Record<PropertyKey, never>; Returns: number
                           },
"get_customer_qr":
{ Args: { "actor": string }; Returns: string
                           },
"list_customers":
{ Args: { "only_active"?: boolean,"search"?: string }; Returns: {
              "created_at": string,"email": string,"full_name": string,"id": string,"is_active": boolean,"order_count": number,"phone": string,"role": Database["public"]['Enums']["app_role"]
            }[]
                           },
"list_partner_members":
{ Args: { "target": string }; Returns: {
              "added_at": string,"email": string,"full_name": string,"phone": string,"user_id": string
            }[]
                           },
"partner_context":
{ Args: { "actor": string }; Returns: {
              "name": string,"partner_id": string,"type": string
            }[]
                           },
"partner_lookup":
{ Args: { "actor": string,"lookup_token": string }; Returns: {
              "available": number,"customer_name": string
            }[]
                           },
"partner_report":
{ Args: { "actor": string,"from_day": string,"to_day": string }; Returns: {
              "amount": number,"confirmed_at": string,"customer_name": string,"reimbursement": number,"reimbursement_percent": number
            }[]
                           },
"partner_requests":
{ Args: { "actor": string }; Returns: {
              "amount": number,"code_shown": boolean,"customer_name": string,"expires_at": string,"id": string,"tries_left": number
            }[]
                           },
"pending_redemptions":
{ Args: { "actor": string }; Returns: {
              "amount": number,"code_shown": boolean,"expires_at": string,"id": string,"partner_name": string
            }[]
                           },
"remove_partner_member":
{ Args: { "actor": string,"target_user": string }; Returns: undefined
                           },
"renew_customer_qr":
{ Args: { "actor": string }; Returns: string
                           },
"save_info_page":
{ Args: { "payload": Json }; Returns: string
                           },
"save_news":
{ Args: { "payload": Json }; Returns: string
                           },
"save_tour":
{ Args: { "payload": Json }; Returns: string
                           },
"set_customer_active":
{ Args: { "active": boolean,"actor": string,"target": string }; Returns: undefined
                           },
"show_redemption_code":
{ Args: { "actor": string,"target": string }; Returns: string
                           }
          }
          Enums: {
            "app_role": "customer"|"partner"|"manager"|"admin"
          }
          CompositeTypes: {
            [_ in never]: never
          }
        }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
  ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
      Row: infer R
    }
    ? R
    : never
  : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
      Insert: infer I
    }
    ? I
    : never
  : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
      Update: infer U
    }
    ? U
    : never
  : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
  ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
  : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
  ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
  : never

export const Constants = {
  "graphql_public": {
          Enums: {
            
          }
        },"public": {
          Enums: {
            "app_role": ["customer", "partner", "manager", "admin"]
          }
        }
} as const
