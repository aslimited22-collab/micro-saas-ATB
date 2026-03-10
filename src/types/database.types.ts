import { 
  UserRole, 
  LeadStatus, 
  OrderStatus, 
  SubscriptionStatus, 
  ReadingStatus, 
  TaskStatus, 
  TaskPriority 
} from '@/lib/constants/enums';

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      admin_profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string;
          role: UserRole;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name: string;
          role?: UserRole;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string;
          role?: UserRole;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      customers: {
        Row: {
          id: string;
          full_name: string;
          whatsapp_number: string;
          email: string | null;
          birth_date: string | null;
          source: string | null;
          status: LeadStatus;
          tags: string[];
          assigned_operator_id: string | null;
          last_contact_date: string | null;
          is_vip: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          full_name: string;
          whatsapp_number: string;
          email?: string | null;
          birth_date?: string | null;
          source?: string | null;
          status?: LeadStatus;
          tags?: string[];
          assigned_operator_id?: string | null;
          last_contact_date?: string | null;
          is_vip?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string;
          whatsapp_number?: string;
          email?: string | null;
          birth_date?: string | null;
          source?: string | null;
          status?: LeadStatus;
          tags?: string[];
          assigned_operator_id?: string | null;
          last_contact_date?: string | null;
          is_vip?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      products: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          price: number;
          delivery_format: string | null;
          questions_allowed: number | null;
          delivery_deadline_hours: number | null;
          is_active: boolean;
          is_subscription: boolean;
          billing_cycle: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          price: number;
          delivery_format?: string | null;
          questions_allowed?: number | null;
          delivery_deadline_hours?: number | null;
          is_active?: boolean;
          is_subscription?: boolean;
          billing_cycle?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          price?: number;
          delivery_format?: string | null;
          questions_allowed?: number | null;
          delivery_deadline_hours?: number | null;
          is_active?: boolean;
          is_subscription?: boolean;
          billing_cycle?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      orders: {
        Row: {
          id: string;
          customer_id: string;
          product_id: string;
          status: OrderStatus;
          payment_status: string | null;
          amount: number;
          order_date: string;
          paid_date: string | null;
          assigned_operator_id: string | null;
          delivery_status: string | null;
          completion_date: string | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          customer_id: string;
          product_id: string;
          status?: OrderStatus;
          payment_status?: string | null;
          amount: number;
          order_date?: string;
          paid_date?: string | null;
          assigned_operator_id?: string | null;
          delivery_status?: string | null;
          completion_date?: string | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          customer_id?: string;
          product_id?: string;
          status?: OrderStatus;
          payment_status?: string | null;
          amount?: number;
          order_date?: string;
          paid_date?: string | null;
          assigned_operator_id?: string | null;
          delivery_status?: string | null;
          completion_date?: string | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      subscriptions: {
        Row: {
          id: string;
          customer_id: string;
          product_id: string;
          status: SubscriptionStatus;
          start_date: string;
          renewal_date: string;
          billing_cycle: string;
          included_benefits: string[];
          remaining_usage: Json | null;
          notes: string | null;
          assigned_operator_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          customer_id: string;
          product_id: string;
          status?: SubscriptionStatus;
          start_date: string;
          renewal_date: string;
          billing_cycle: string;
          included_benefits?: string[];
          remaining_usage?: Json | null;
          notes?: string | null;
          assigned_operator_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          customer_id?: string;
          product_id?: string;
          status?: SubscriptionStatus;
          start_date?: string;
          renewal_date?: string;
          billing_cycle?: string;
          included_benefits?: string[];
          remaining_usage?: Json | null;
          notes?: string | null;
          assigned_operator_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      readings: {
        Row: {
          id: string;
          customer_id: string;
          order_id: string | null;
          reading_type: string;
          question: string | null;
          selected_spread: string | null;
          cards_drawn: Json | null;
          ai_generated_interpretation: string | null;
          final_edited_interpretation: string | null;
          status: ReadingStatus;
          assigned_operator_id: string | null;
          sent_via_whatsapp: boolean;
          sent_date: string | null;
          mood_context: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          customer_id: string;
          order_id?: string | null;
          reading_type: string;
          question?: string | null;
          selected_spread?: string | null;
          cards_drawn?: Json | null;
          ai_generated_interpretation?: string | null;
          final_edited_interpretation?: string | null;
          status?: ReadingStatus;
          assigned_operator_id?: string | null;
          sent_via_whatsapp?: boolean;
          sent_date?: string | null;
          mood_context?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          customer_id?: string;
          order_id?: string | null;
          reading_type?: string;
          question?: string | null;
          selected_spread?: string | null;
          cards_drawn?: Json | null;
          ai_generated_interpretation?: string | null;
          final_edited_interpretation?: string | null;
          status?: ReadingStatus;
          assigned_operator_id?: string | null;
          sent_via_whatsapp?: boolean;
          sent_date?: string | null;
          mood_context?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      message_templates: {
        Row: {
          id: string;
          name: string;
          category: string;
          subject: string | null;
          body: string;
          variables: string[];
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          category: string;
          subject?: string | null;
          body: string;
          variables?: string[];
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          category?: string;
          subject?: string | null;
          body?: string;
          variables?: string[];
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      tasks: {
        Row: {
          id: string;
          customer_id: string | null;
          order_id: string | null;
          title: string;
          description: string | null;
          task_type: string;
          status: TaskStatus;
          priority: TaskPriority;
          due_date: string | null;
          assigned_to: string | null;
          created_by: string | null;
          completed_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          customer_id?: string | null;
          order_id?: string | null;
          title: string;
          description?: string | null;
          task_type: string;
          status?: TaskStatus;
          priority?: TaskPriority;
          due_date?: string | null;
          assigned_to?: string | null;
          created_by?: string | null;
          completed_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          customer_id?: string | null;
          order_id?: string | null;
          title?: string;
          description?: string | null;
          task_type?: string;
          status?: TaskStatus;
          priority?: TaskPriority;
          due_date?: string | null;
          assigned_to?: string | null;
          created_by?: string | null;
          completed_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      notes: {
        Row: {
          id: string;
          customer_id: string | null;
          order_id: string | null;
          content: string;
          created_by: string;
          is_important: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          customer_id?: string | null;
          order_id?: string | null;
          content: string;
          created_by: string;
          is_important?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          customer_id?: string | null;
          order_id?: string | null;
          content?: string;
          created_by?: string;
          is_important?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      activity_log: {
        Row: {
          id: string;
          user_id: string | null;
          action: string;
          entity_type: string;
          entity_id: string | null;
          details: Json | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          action: string;
          entity_type: string;
          entity_id?: string | null;
          details?: Json | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          action?: string;
          entity_type?: string;
          entity_id?: string | null;
          details?: Json | null;
          created_at?: string;
        };
      };
    };
  };
}
