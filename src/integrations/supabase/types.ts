export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      activity_logs: {
        Row: {
          action: string
          clinic_id: string | null
          created_at: string
          details: NonNullable<Json>
          id: string
          record_id: string | null
          table_name: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          clinic_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          record_id?: string | null
          table_name: string
          user_id?: string | null
        }
        Update: {
          action?: string
          clinic_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          record_id?: string | null
          table_name?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "activity_logs_clinic_id_fkey"
            columns: ["clinic_id"]
            isOneToOne: false
            referencedRelation: "clinics"
            referencedColumns: ["id"]
          },
        ]
      }
      appointments: {
        Row: {
          appointment_date: string
          appointment_time: string
          clinic_id: string
          created_at: string
          duration: number
          id: string
          notes: string | null
          patient_id: string | null
          patient_name: string
          procedure_id: string | null
          procedure_name: string
          professional_id: string | null
          professional_name: string
          status: string
          updated_at: string
          value: number | null
        }
        ComputedFields: never
        Insert: {
          appointment_date: string
          appointment_time: string
          clinic_id: string
          created_at?: string
          duration?: number
          id?: string
          notes?: string | null
          patient_id?: string | null
          patient_name: string
          procedure_id?: string | null
          procedure_name: string
          professional_id?: string | null
          professional_name: string
          status?: string
          updated_at?: string
          value?: number | null
        }
        Update: {
          appointment_date?: string
          appointment_time?: string
          clinic_id?: string
          created_at?: string
          duration?: number
          id?: string
          notes?: string | null
          patient_id?: string | null
          patient_name?: string
          procedure_id?: string | null
          procedure_name?: string
          professional_id?: string | null
          professional_name?: string
          status?: string
          updated_at?: string
          value?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "appointments_clinic_id_fkey"
            columns: ["clinic_id"]
            isOneToOne: false
            referencedRelation: "clinics"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_procedure_id_fkey"
            columns: ["procedure_id"]
            isOneToOne: false
            referencedRelation: "procedures"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_professional_id_fkey"
            columns: ["professional_id"]
            isOneToOne: false
            referencedRelation: "professionals"
            referencedColumns: ["id"]
          },
        ]
      }
      bank_accounts: {
        Row: {
          account_number: string
          account_type: string
          active: boolean
          agency: string
          bank_name: string
          clinic_id: string
          company_id: string | null
          created_at: string
          current_balance: number
          id: string
          initial_balance: number
          initial_date: string
          notes: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_number: string
          account_type?: string
          active?: boolean
          agency: string
          bank_name: string
          clinic_id: string
          company_id?: string | null
          created_at?: string
          current_balance?: number
          id?: string
          initial_balance?: number
          initial_date: string
          notes?: string | null
          updated_at?: string
        }
        Update: {
          account_number?: string
          account_type?: string
          active?: boolean
          agency?: string
          bank_name?: string
          clinic_id?: string
          company_id?: string | null
          created_at?: string
          current_balance?: number
          id?: string
          initial_balance?: number
          initial_date?: string
          notes?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "bank_accounts_clinic_id_fkey"
            columns: ["clinic_id"]
            isOneToOne: false
            referencedRelation: "clinics"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bank_accounts_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      cash_movements: {
        Row: {
          amount: number
          bank_account_id: string
          category: string | null
          category_id: string | null
          clinic_id: string
          company_id: string
          created_at: string
          description: string
          id: string
          movement_date: string
          notes: string | null
          supplier_id: string | null
          supplier_name: string | null
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          bank_account_id: string
          category?: string | null
          category_id?: string | null
          clinic_id: string
          company_id: string
          created_at?: string
          description: string
          id?: string
          movement_date?: string
          notes?: string | null
          supplier_id?: string | null
          supplier_name?: string | null
          type: string
          updated_at?: string
        }
        Update: {
          amount?: number
          bank_account_id?: string
          category?: string | null
          category_id?: string | null
          clinic_id?: string
          company_id?: string
          created_at?: string
          description?: string
          id?: string
          movement_date?: string
          notes?: string | null
          supplier_id?: string | null
          supplier_name?: string | null
          type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cash_movements_bank_account_id_fkey"
            columns: ["bank_account_id"]
            isOneToOne: false
            referencedRelation: "bank_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cash_movements_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "financial_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cash_movements_clinic_id_fkey"
            columns: ["clinic_id"]
            isOneToOne: false
            referencedRelation: "clinics"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cash_movements_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cash_movements_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      cash_opening_overrides: {
        Row: {
          bank_account_id: string
          clinic_id: string
          created_at: string
          effective_month: string
          id: string
          opening_balance: number
          reason: string | null
        }
        ComputedFields: never
        Insert: {
          bank_account_id: string
          clinic_id: string
          created_at?: string
          effective_month: string
          id?: string
          opening_balance: number
          reason?: string | null
        }
        Update: {
          bank_account_id?: string
          clinic_id?: string
          created_at?: string
          effective_month?: string
          id?: string
          opening_balance?: number
          reason?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cash_opening_overrides_bank_account_id_fkey"
            columns: ["bank_account_id"]
            isOneToOne: false
            referencedRelation: "bank_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cash_opening_overrides_clinic_id_fkey"
            columns: ["clinic_id"]
            isOneToOne: false
            referencedRelation: "clinics"
            referencedColumns: ["id"]
          },
        ]
      }
      cash_sessions: {
        Row: {
          bank_account_id: string | null
          clinic_id: string
          closed_at: string | null
          closed_by: string | null
          closing_balance: number | null
          created_at: string
          id: string
          notes: string | null
          opened_at: string
          opened_by: string | null
          opening_balance: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bank_account_id?: string | null
          clinic_id: string
          closed_at?: string | null
          closed_by?: string | null
          closing_balance?: number | null
          created_at?: string
          id?: string
          notes?: string | null
          opened_at?: string
          opened_by?: string | null
          opening_balance?: number
          updated_at?: string
        }
        Update: {
          bank_account_id?: string | null
          clinic_id?: string
          closed_at?: string | null
          closed_by?: string | null
          closing_balance?: number | null
          created_at?: string
          id?: string
          notes?: string | null
          opened_at?: string
          opened_by?: string | null
          opening_balance?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cash_sessions_bank_account_id_fkey"
            columns: ["bank_account_id"]
            isOneToOne: false
            referencedRelation: "bank_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cash_sessions_clinic_id_fkey"
            columns: ["clinic_id"]
            isOneToOne: false
            referencedRelation: "clinics"
            referencedColumns: ["id"]
          },
        ]
      }
      clinic_member_permissions: {
        Row: {
          can_create: boolean
          can_delete: boolean
          can_update: boolean
          can_view: boolean
          clinic_id: string
          created_at: string
          id: string
          member_id: string
          module: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          can_create?: boolean
          can_delete?: boolean
          can_update?: boolean
          can_view?: boolean
          clinic_id: string
          created_at?: string
          id?: string
          member_id: string
          module: string
          updated_at?: string
        }
        Update: {
          can_create?: boolean
          can_delete?: boolean
          can_update?: boolean
          can_view?: boolean
          clinic_id?: string
          created_at?: string
          id?: string
          member_id?: string
          module?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "clinic_member_permissions_clinic_id_fkey"
            columns: ["clinic_id"]
            isOneToOne: false
            referencedRelation: "clinics"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clinic_member_permissions_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "clinic_members"
            referencedColumns: ["id"]
          },
        ]
      }
      clinic_members: {
        Row: {
          active: boolean
          clinic_id: string
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          clinic_id: string
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          active?: boolean
          clinic_id?: string
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "clinic_members_clinic_id_fkey"
            columns: ["clinic_id"]
            isOneToOne: false
            referencedRelation: "clinics"
            referencedColumns: ["id"]
          },
        ]
      }
      clinic_working_hours: {
        Row: {
          clinic_id: string
          created_at: string
          day_of_week: number
          end_time: string
          id: string
          is_open: boolean
          slot_minutes: number
          start_time: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          clinic_id: string
          created_at?: string
          day_of_week: number
          end_time?: string
          id?: string
          is_open?: boolean
          slot_minutes?: number
          start_time?: string
          updated_at?: string
        }
        Update: {
          clinic_id?: string
          created_at?: string
          day_of_week?: number
          end_time?: string
          id?: string
          is_open?: boolean
          slot_minutes?: number
          start_time?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "clinic_working_hours_clinic_id_fkey"
            columns: ["clinic_id"]
            isOneToOne: false
            referencedRelation: "clinics"
            referencedColumns: ["id"]
          },
        ]
      }
      clinical_records: {
        Row: {
          attachments: string[]
          clinic_id: string
          complaint: string | null
          created_at: string
          diagnosis: string | null
          id: string
          observations: string | null
          patient_id: string | null
          patient_name: string
          prescription: string | null
          procedure_performed: string | null
          professional_id: string | null
          professional_name: string | null
          record_date: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attachments?: string[]
          clinic_id: string
          complaint?: string | null
          created_at?: string
          diagnosis?: string | null
          id?: string
          observations?: string | null
          patient_id?: string | null
          patient_name: string
          prescription?: string | null
          procedure_performed?: string | null
          professional_id?: string | null
          professional_name?: string | null
          record_date?: string
          updated_at?: string
        }
        Update: {
          attachments?: string[]
          clinic_id?: string
          complaint?: string | null
          created_at?: string
          diagnosis?: string | null
          id?: string
          observations?: string | null
          patient_id?: string | null
          patient_name?: string
          prescription?: string | null
          procedure_performed?: string | null
          professional_id?: string | null
          professional_name?: string | null
          record_date?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "clinical_records_clinic_id_fkey"
            columns: ["clinic_id"]
            isOneToOne: false
            referencedRelation: "clinics"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clinical_records_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clinical_records_professional_id_fkey"
            columns: ["professional_id"]
            isOneToOne: false
            referencedRelation: "professionals"
            referencedColumns: ["id"]
          },
        ]
      }
      clinics: {
        Row: {
          address: string | null
          cnpj: string | null
          created_at: string
          created_by: string
          email: string | null
          id: string
          logo_url: string | null
          name: string
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          cnpj?: string | null
          created_at?: string
          created_by: string
          email?: string | null
          id?: string
          logo_url?: string | null
          name?: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          cnpj?: string | null
          created_at?: string
          created_by?: string
          email?: string | null
          id?: string
          logo_url?: string | null
          name?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      commission_adjustments: {
        Row: {
          amount: number
          clinic_id: string
          company_id: string
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          kind: string
          period: string
          supplier_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          clinic_id: string
          company_id: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          kind: string
          period: string
          supplier_id: string
          updated_at?: string
        }
        Update: {
          amount?: number
          clinic_id?: string
          company_id?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          kind?: string
          period?: string
          supplier_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "commission_adjustments_clinic_id_fkey"
            columns: ["clinic_id"]
            isOneToOne: false
            referencedRelation: "clinics"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commission_adjustments_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commission_adjustments_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      companies: {
        Row: {
          active: boolean
          address: string | null
          clinic_id: string
          cnpj: string | null
          code: number | null
          created_at: string
          email: string | null
          id: string
          legal_name: string | null
          name: string
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          address?: string | null
          clinic_id: string
          cnpj?: string | null
          code?: number | null
          created_at?: string
          email?: string | null
          id?: string
          legal_name?: string | null
          name: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          address?: string | null
          clinic_id?: string
          cnpj?: string | null
          code?: number | null
          created_at?: string
          email?: string | null
          id?: string
          legal_name?: string | null
          name?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "companies_clinic_id_fkey"
            columns: ["clinic_id"]
            isOneToOne: false
            referencedRelation: "clinics"
            referencedColumns: ["id"]
          },
        ]
      }
      financial_categories: {
        Row: {
          clinic_id: string
          created_at: string
          id: string
          name: string
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          clinic_id: string
          created_at?: string
          id?: string
          name: string
          type: string
          updated_at?: string
        }
        Update: {
          clinic_id?: string
          created_at?: string
          id?: string
          name?: string
          type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "financial_categories_clinic_id_fkey"
            columns: ["clinic_id"]
            isOneToOne: false
            referencedRelation: "clinics"
            referencedColumns: ["id"]
          },
        ]
      }
      patients: {
        Row: {
          address: string | null
          birth_date: string | null
          clinic_id: string
          code: number | null
          cpf: string | null
          created_at: string
          email: string | null
          id: string
          insurance: string | null
          medical_notes: string | null
          name: string
          notes: string | null
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          birth_date?: string | null
          clinic_id: string
          code?: number | null
          cpf?: string | null
          created_at?: string
          email?: string | null
          id?: string
          insurance?: string | null
          medical_notes?: string | null
          name: string
          notes?: string | null
          phone?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          birth_date?: string | null
          clinic_id?: string
          code?: number | null
          cpf?: string | null
          created_at?: string
          email?: string | null
          id?: string
          insurance?: string | null
          medical_notes?: string | null
          name?: string
          notes?: string | null
          phone?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "patients_clinic_id_fkey"
            columns: ["clinic_id"]
            isOneToOne: false
            referencedRelation: "clinics"
            referencedColumns: ["id"]
          },
        ]
      }
      patrimonies: {
        Row: {
          clinic_id: string
          color: string | null
          created_at: string
          description: string | null
          environment: string
          id: string
          model: string | null
          name: string
          photo_url: string | null
          quantity: number
          source_row: number | null
          source_sheet: string | null
          status: string
          supplier: string | null
          updated_at: string
          value: number
        }
        ComputedFields: never
        Insert: {
          clinic_id: string
          color?: string | null
          created_at?: string
          description?: string | null
          environment: string
          id?: string
          model?: string | null
          name: string
          photo_url?: string | null
          quantity?: number
          source_row?: number | null
          source_sheet?: string | null
          status?: string
          supplier?: string | null
          updated_at?: string
          value?: number
        }
        Update: {
          clinic_id?: string
          color?: string | null
          created_at?: string
          description?: string | null
          environment?: string
          id?: string
          model?: string | null
          name?: string
          photo_url?: string | null
          quantity?: number
          source_row?: number | null
          source_sheet?: string | null
          status?: string
          supplier?: string | null
          updated_at?: string
          value?: number
        }
        Relationships: [
          {
            foreignKeyName: "patrimonies_clinic_id_fkey"
            columns: ["clinic_id"]
            isOneToOne: false
            referencedRelation: "clinics"
            referencedColumns: ["id"]
          },
        ]
      }
      payable_installments: {
        Row: {
          acrescimo: number
          amount: number
          bank_account_id: string | null
          clinic_id: string
          created_at: string
          desconto: number | null
          due_date: string
          external_id: string | null
          id: string
          installment_number: number
          juros_multa: number | null
          notes: string | null
          paid_amount: number | null
          paid_date: string | null
          payable_id: string
          payment_company_id: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          acrescimo?: number
          amount?: number
          bank_account_id?: string | null
          clinic_id: string
          created_at?: string
          desconto?: number | null
          due_date: string
          external_id?: string | null
          id?: string
          installment_number?: number
          juros_multa?: number | null
          notes?: string | null
          paid_amount?: number | null
          paid_date?: string | null
          payable_id: string
          payment_company_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          acrescimo?: number
          amount?: number
          bank_account_id?: string | null
          clinic_id?: string
          created_at?: string
          desconto?: number | null
          due_date?: string
          external_id?: string | null
          id?: string
          installment_number?: number
          juros_multa?: number | null
          notes?: string | null
          paid_amount?: number | null
          paid_date?: string | null
          payable_id?: string
          payment_company_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payable_installments_bank_account_id_fkey"
            columns: ["bank_account_id"]
            isOneToOne: false
            referencedRelation: "bank_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payable_installments_clinic_id_fkey"
            columns: ["clinic_id"]
            isOneToOne: false
            referencedRelation: "clinics"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payable_installments_payable_id_fkey"
            columns: ["payable_id"]
            isOneToOne: false
            referencedRelation: "payables"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payable_installments_payment_company_id_fkey"
            columns: ["payment_company_id"]
            isOneToOne: false
            referencedRelation: "clinics"
            referencedColumns: ["id"]
          },
        ]
      }
      payables: {
        Row: {
          amount: number
          category: string | null
          clinic_id: string
          commission_period: string | null
          company_id: string | null
          company_name: string | null
          created_at: string
          description: string
          due_date: string
          external_id: string | null
          first_due_date: string | null
          id: string
          installments_count: number
          issue_date: string | null
          paid_date: string | null
          source_notes: string | null
          status: string
          supplier: string
          supplier_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          category?: string | null
          clinic_id: string
          commission_period?: string | null
          company_id?: string | null
          company_name?: string | null
          created_at?: string
          description: string
          due_date: string
          external_id?: string | null
          first_due_date?: string | null
          id?: string
          installments_count?: number
          issue_date?: string | null
          paid_date?: string | null
          source_notes?: string | null
          status?: string
          supplier: string
          supplier_id?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          category?: string | null
          clinic_id?: string
          commission_period?: string | null
          company_id?: string | null
          company_name?: string | null
          created_at?: string
          description?: string
          due_date?: string
          external_id?: string | null
          first_due_date?: string | null
          id?: string
          installments_count?: number
          issue_date?: string | null
          paid_date?: string | null
          source_notes?: string | null
          status?: string
          supplier?: string
          supplier_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payables_clinic_id_fkey"
            columns: ["clinic_id"]
            isOneToOne: false
            referencedRelation: "clinics"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payables_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      procedures: {
        Row: {
          active: boolean
          average_duration: number
          bonus_type: string
          bonus_value: number
          clinic_id: string
          company_id: string | null
          created_at: string
          default_price: number
          id: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          average_duration?: number
          bonus_type?: string
          bonus_value?: number
          clinic_id: string
          company_id?: string | null
          created_at?: string
          default_price?: number
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          average_duration?: number
          bonus_type?: string
          bonus_value?: number
          clinic_id?: string
          company_id?: string | null
          created_at?: string
          default_price?: number
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "procedures_clinic_id_fkey"
            columns: ["clinic_id"]
            isOneToOne: false
            referencedRelation: "clinics"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "procedures_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      professionals: {
        Row: {
          active: boolean
          clinic_id: string
          commission_rate: number
          created_at: string
          email: string | null
          id: string
          name: string
          phone: string | null
          specialty: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          clinic_id: string
          commission_rate?: number
          created_at?: string
          email?: string | null
          id?: string
          name: string
          phone?: string | null
          specialty?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          clinic_id?: string
          commission_rate?: number
          created_at?: string
          email?: string | null
          id?: string
          name?: string
          phone?: string | null
          specialty?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "professionals_clinic_id_fkey"
            columns: ["clinic_id"]
            isOneToOne: false
            referencedRelation: "clinics"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          job_title: string | null
          password_setup_required: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          job_title?: string | null
          password_setup_required?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          job_title?: string | null
          password_setup_required?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      receivable_items: {
        Row: {
          amount: number
          clinic_id: string
          created_at: string
          execution_date: string | null
          executor_id: string | null
          id: string
          procedure_id: string | null
          procedure_name: string
          quantity: number
          receivable_id: string
          seller_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          clinic_id: string
          created_at?: string
          execution_date?: string | null
          executor_id?: string | null
          id?: string
          procedure_id?: string | null
          procedure_name?: string
          quantity?: number
          receivable_id: string
          seller_id?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          clinic_id?: string
          created_at?: string
          execution_date?: string | null
          executor_id?: string | null
          id?: string
          procedure_id?: string | null
          procedure_name?: string
          quantity?: number
          receivable_id?: string
          seller_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "receivable_items_clinic_id_fkey"
            columns: ["clinic_id"]
            isOneToOne: false
            referencedRelation: "clinics"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "receivable_items_executor_id_fkey"
            columns: ["executor_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "receivable_items_procedure_id_fkey"
            columns: ["procedure_id"]
            isOneToOne: false
            referencedRelation: "procedures"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "receivable_items_receivable_id_fkey"
            columns: ["receivable_id"]
            isOneToOne: false
            referencedRelation: "receivables"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "receivable_items_seller_id_fkey"
            columns: ["seller_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      receivables: {
        Row: {
          addition_amount: number
          amount: number
          bank_account_id: string | null
          card_installments: number
          category: string | null
          clinic_id: string
          company_id: string | null
          company_name: string | null
          created_at: string
          due_date: string
          execution_date: string | null
          executor_id: string | null
          fee_category: string | null
          id: string
          import_batch_id: string | null
          import_filename: string | null
          import_nsu: string | null
          import_provider: string | null
          import_transaction_id: string | null
          installments: number
          interest_amount: number
          machine_fee: number
          machine_identifier: string | null
          net_amount: number | null
          paid_date: string | null
          patient_id: string | null
          patient_name: string
          payment_company_id: string | null
          payment_method: string | null
          procedure_id: string | null
          procedure_name: string
          professional_id: string | null
          professional_name: string | null
          quantity: number
          sale_date: string
          seller_id: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          addition_amount?: number
          amount?: number
          bank_account_id?: string | null
          card_installments?: number
          category?: string | null
          clinic_id: string
          company_id?: string | null
          company_name?: string | null
          created_at?: string
          due_date: string
          execution_date?: string | null
          executor_id?: string | null
          fee_category?: string | null
          id?: string
          import_batch_id?: string | null
          import_filename?: string | null
          import_nsu?: string | null
          import_provider?: string | null
          import_transaction_id?: string | null
          installments?: number
          interest_amount?: number
          machine_fee?: number
          machine_identifier?: string | null
          net_amount?: never
          paid_date?: string | null
          patient_id?: string | null
          patient_name: string
          payment_company_id?: string | null
          payment_method?: string | null
          procedure_id?: string | null
          procedure_name: string
          professional_id?: string | null
          professional_name?: string | null
          quantity?: number
          sale_date?: string
          seller_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          addition_amount?: number
          amount?: number
          bank_account_id?: string | null
          card_installments?: number
          category?: string | null
          clinic_id?: string
          company_id?: string | null
          company_name?: string | null
          created_at?: string
          due_date?: string
          execution_date?: string | null
          executor_id?: string | null
          fee_category?: string | null
          id?: string
          import_batch_id?: string | null
          import_filename?: string | null
          import_nsu?: string | null
          import_provider?: string | null
          import_transaction_id?: string | null
          installments?: number
          interest_amount?: number
          machine_fee?: number
          machine_identifier?: string | null
          net_amount?: never
          paid_date?: string | null
          patient_id?: string | null
          patient_name?: string
          payment_company_id?: string | null
          payment_method?: string | null
          procedure_id?: string | null
          procedure_name?: string
          professional_id?: string | null
          professional_name?: string | null
          quantity?: number
          sale_date?: string
          seller_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "receivables_bank_account_id_fkey"
            columns: ["bank_account_id"]
            isOneToOne: false
            referencedRelation: "bank_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "receivables_clinic_id_fkey"
            columns: ["clinic_id"]
            isOneToOne: false
            referencedRelation: "clinics"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "receivables_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "receivables_executor_id_fkey"
            columns: ["executor_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "receivables_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "receivables_payment_company_id_fkey"
            columns: ["payment_company_id"]
            isOneToOne: false
            referencedRelation: "clinics"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "receivables_procedure_id_fkey"
            columns: ["procedure_id"]
            isOneToOne: false
            referencedRelation: "procedures"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "receivables_professional_id_fkey"
            columns: ["professional_id"]
            isOneToOne: false
            referencedRelation: "professionals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "receivables_seller_id_fkey"
            columns: ["seller_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      registration_code_counters: {
        Row: {
          clinic_id: string
          entity: string
          last_code: number
        }
        ComputedFields: never
        Insert: {
          clinic_id: string
          entity: string
          last_code?: number
        }
        Update: {
          clinic_id?: string
          entity?: string
          last_code?: number
        }
        Relationships: [
          {
            foreignKeyName: "registration_code_counters_clinic_id_fkey"
            columns: ["clinic_id"]
            isOneToOne: false
            referencedRelation: "clinics"
            referencedColumns: ["id"]
          },
        ]
      }
      sectors: {
        Row: {
          active: boolean
          clinic_id: string
          created_at: string
          goal_amount: number
          goal_period: string
          id: string
          name: string
          notes: string | null
          responsible_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          clinic_id: string
          created_at?: string
          goal_amount?: number
          goal_period?: string
          id?: string
          name: string
          notes?: string | null
          responsible_id?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          clinic_id?: string
          created_at?: string
          goal_amount?: number
          goal_period?: string
          id?: string
          name?: string
          notes?: string | null
          responsible_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sectors_clinic_id_fkey"
            columns: ["clinic_id"]
            isOneToOne: false
            referencedRelation: "clinics"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sectors_responsible_id_fkey"
            columns: ["responsible_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      suppliers: {
        Row: {
          account: string | null
          agency: string | null
          bank: string | null
          category: string | null
          clinic_id: string
          cnpj: string | null
          code: number | null
          commission_rate: number | null
          created_at: string
          document: string | null
          email: string | null
          external_id: string | null
          id: string
          individual_goal: number | null
          is_collaborator: boolean
          job_title: string | null
          legal_name: string | null
          mobile: string | null
          name: string
          notes: string | null
          phone: string | null
          pix_key: string | null
          sector_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account?: string | null
          agency?: string | null
          bank?: string | null
          category?: string | null
          clinic_id: string
          cnpj?: string | null
          code?: number | null
          commission_rate?: number | null
          created_at?: string
          document?: string | null
          email?: string | null
          external_id?: string | null
          id?: string
          individual_goal?: number | null
          is_collaborator?: boolean
          job_title?: string | null
          legal_name?: string | null
          mobile?: string | null
          name: string
          notes?: string | null
          phone?: string | null
          pix_key?: string | null
          sector_id?: string | null
          updated_at?: string
        }
        Update: {
          account?: string | null
          agency?: string | null
          bank?: string | null
          category?: string | null
          clinic_id?: string
          cnpj?: string | null
          code?: number | null
          commission_rate?: number | null
          created_at?: string
          document?: string | null
          email?: string | null
          external_id?: string | null
          id?: string
          individual_goal?: number | null
          is_collaborator?: boolean
          job_title?: string | null
          legal_name?: string | null
          mobile?: string | null
          name?: string
          notes?: string | null
          phone?: string | null
          pix_key?: string | null
          sector_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "suppliers_clinic_id_fkey"
            columns: ["clinic_id"]
            isOneToOne: false
            referencedRelation: "clinics"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "suppliers_sector_id_fkey"
            columns: ["sector_id"]
            isOneToOne: false
            referencedRelation: "sectors"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      add_clinic_member_by_email: {
        Args: {
          _clinic_id: string
          _email: string
          _role?: Database["public"]["Enums"]["app_role"]
        }
        Returns: {
          active: boolean
          email: string
          full_name: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }[]
      }
      commission_access: {
        Args: { _action: string; _clinic: string }
        Returns: boolean
      }
      delete_import_batch: {
        Args: { _batch: string; _clinic: string }
        Returns: number
      }
      generate_commission_payables: {
        Args: {
          _basis: string
          _category: string
          _clinic: string
          _company: string
          _due: string
          _month: string
        }
        Returns: number
      }
      has_clinic_role: {
        Args: {
          _clinic_id: string
          _role: Database["public"]["Enums"]["app_role"]
        }
        Returns: boolean
      }
      import_pagbank_receivables: {
        Args: {
          _account: string
          _clinic: string
          _company: string
          _fee: string
          _filename: string
          _patient: string
          _received: string
          _revenue: string
          _rows: Json
        }
        Returns: Json
      }
      is_clinic_member: { Args: { _clinic_id: string }; Returns: boolean }
      preview_commissions: {
        Args: {
          _basis?: string
          _clinic: string
          _company: string
          _month: string
        }
        Returns: Json
      }
      set_clinic_member_permission: {
        Args: {
          _can_create: boolean
          _can_delete: boolean
          _can_update: boolean
          _can_view: boolean
          _clinic_id: string
          _member_id: string
          _module: string
        }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "reception" | "dentist" | "finance"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "reception", "dentist", "finance"],
    },
  },
} as const
