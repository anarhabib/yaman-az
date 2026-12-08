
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
                },"profiles": {
                  Row: {
                    "created_at": string,"full_name": string,"id": string,"locale": string,"phone": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"full_name"?: string,"id": string,"locale"?: string,"phone"?: string | null
                  }
                  Update: {
                    "created_at"?: string,"full_name"?: string,"id"?: string,"locale"?: string,"phone"?: string | null
                  }
                  Relationships: [
                    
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
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                }
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "save_info_page":
{ Args: { "payload": Json }; Returns: string
                           },
"save_news":
{ Args: { "payload": Json }; Returns: string
                           },
"save_tour":
{ Args: { "payload": Json }; Returns: string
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
