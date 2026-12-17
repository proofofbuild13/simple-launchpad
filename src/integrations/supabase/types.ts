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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      admin_audit_logs: {
        Row: {
          action_type: string
          actor_id: string | null
          actor_role: string | null
          created_at: string
          entity_id: string | null
          entity_type: string | null
          id: string
          ip_address: string | null
          metadata: Json | null
        }
        ComputedFields: never
        Insert: {
          action_type: string
          actor_id?: string | null
          actor_role?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          ip_address?: string | null
          metadata?: Json | null
        }
        Update: {
          action_type?: string
          actor_id?: string | null
          actor_role?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          ip_address?: string | null
          metadata?: Json | null
        }
        Relationships: []
      }
      agent_messages: {
        Row: {
          content: string | null
          created_at: string
          id: string
          parts: NonNullable<Json>
          role: string
          thread_id: string
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string
          id?: string
          parts?: NonNullable<Json>
          role: string
          thread_id: string
        }
        Update: {
          content?: string | null
          created_at?: string
          id?: string
          parts?: NonNullable<Json>
          role?: string
          thread_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "agent_messages_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "agent_threads"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_threads: {
        Row: {
          created_at: string
          current_stage: number
          founder_id: string
          id: string
          project_id: string | null
          stats: NonNullable<Json>
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_stage?: number
          founder_id: string
          id?: string
          project_id?: string | null
          stats?: NonNullable<Json>
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          current_stage?: number
          founder_id?: string
          id?: string
          project_id?: string | null
          stats?: NonNullable<Json>
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "agent_threads_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_ui_state: {
        Row: {
          created_at: string
          updated_at: string
          user_id: string
          walkthrough_dismissed: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          updated_at?: string
          user_id: string
          walkthrough_dismissed?: boolean
        }
        Update: {
          created_at?: string
          updated_at?: string
          user_id?: string
          walkthrough_dismissed?: boolean
        }
        Relationships: []
      }
      ai_submission_evaluations: {
        Row: {
          created_at: string
          error: string | null
          evaluated_at: string | null
          gaps: string[] | null
          id: string
          model_used: string | null
          project_id: string
          prompt_version: number | null
          recommendation: string | null
          score_execution: number | null
          score_feasibility: number | null
          score_innovation: number | null
          score_problem_fit: number | null
          score_ux: number | null
          startup_grade: string | null
          strengths: string[] | null
          submission_id: string
          summary_verdict: string | null
          total_score: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error?: string | null
          evaluated_at?: string | null
          gaps?: string[] | null
          id?: string
          model_used?: string | null
          project_id: string
          prompt_version?: number | null
          recommendation?: string | null
          score_execution?: number | null
          score_feasibility?: number | null
          score_innovation?: number | null
          score_problem_fit?: number | null
          score_ux?: number | null
          startup_grade?: string | null
          strengths?: string[] | null
          submission_id: string
          summary_verdict?: string | null
          total_score?: never
        }
        Update: {
          created_at?: string
          error?: string | null
          evaluated_at?: string | null
          gaps?: string[] | null
          id?: string
          model_used?: string | null
          project_id?: string
          prompt_version?: number | null
          recommendation?: string | null
          score_execution?: number | null
          score_feasibility?: number | null
          score_innovation?: number | null
          score_problem_fit?: number | null
          score_ux?: number | null
          startup_grade?: string | null
          strengths?: string[] | null
          submission_id?: string
          summary_verdict?: string | null
          total_score?: never
        }
        Relationships: [
          {
            foreignKeyName: "ai_submission_evaluations_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: true
            referencedRelation: "submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      builder_profiles: {
        Row: {
          available: boolean | null
          avatar_url: string | null
          banner_image: string | null
          bio: string | null
          completion_rate: number | null
          created_at: string
          domain: string | null
          experience_level: string | null
          featured_projects: Json | null
          full_name: string
          github: string | null
          hourly_rate: number | null
          id: string
          linkedin: string | null
          location: string | null
          open_to_full_time: boolean
          phone: string | null
          portfolio: string | null
          rating: number | null
          reputation_nft_id: string | null
          response_time_hours: number | null
          skills: string[] | null
          title: string | null
          total_projects: number | null
          updated_at: string
          username: string | null
          verified: boolean | null
          wallet_address: string | null
          work_preference: string | null
        }
        ComputedFields: never
        Insert: {
          available?: boolean | null
          avatar_url?: string | null
          banner_image?: string | null
          bio?: string | null
          completion_rate?: number | null
          created_at?: string
          domain?: string | null
          experience_level?: string | null
          featured_projects?: Json | null
          full_name: string
          github?: string | null
          hourly_rate?: number | null
          id: string
          linkedin?: string | null
          location?: string | null
          open_to_full_time?: boolean
          phone?: string | null
          portfolio?: string | null
          rating?: number | null
          reputation_nft_id?: string | null
          response_time_hours?: number | null
          skills?: string[] | null
          title?: string | null
          total_projects?: number | null
          updated_at?: string
          username?: string | null
          verified?: boolean | null
          wallet_address?: string | null
          work_preference?: string | null
        }
        Update: {
          available?: boolean | null
          avatar_url?: string | null
          banner_image?: string | null
          bio?: string | null
          completion_rate?: number | null
          created_at?: string
          domain?: string | null
          experience_level?: string | null
          featured_projects?: Json | null
          full_name?: string
          github?: string | null
          hourly_rate?: number | null
          id?: string
          linkedin?: string | null
          location?: string | null
          open_to_full_time?: boolean
          phone?: string | null
          portfolio?: string | null
          rating?: number | null
          reputation_nft_id?: string | null
          response_time_hours?: number | null
          skills?: string[] | null
          title?: string | null
          total_projects?: number | null
          updated_at?: string
          username?: string | null
          verified?: boolean | null
          wallet_address?: string | null
          work_preference?: string | null
        }
        Relationships: []
      }
      certifications: {
        Row: {
          created_at: string
          credential_url: string | null
          id: string
          issue_date: string | null
          issuer: string | null
          name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          credential_url?: string | null
          id?: string
          issue_date?: string | null
          issuer?: string | null
          name: string
          user_id: string
        }
        Update: {
          created_at?: string
          credential_url?: string | null
          id?: string
          issue_date?: string | null
          issuer?: string | null
          name?: string
          user_id?: string
        }
        Relationships: []
      }
      challenge_applications: {
        Row: {
          approved_at: string | null
          builder_id: string
          challenge_id: string
          created_at: string
          feedback: string | null
          id: string
          pitch: string
          portfolio_url: string | null
          reviewed_at: string | null
          status: string
          submission_url: string | null
          submitted_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          builder_id: string
          challenge_id: string
          created_at?: string
          feedback?: string | null
          id?: string
          pitch: string
          portfolio_url?: string | null
          reviewed_at?: string | null
          status?: string
          submission_url?: string | null
          submitted_at?: string | null
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          builder_id?: string
          challenge_id?: string
          created_at?: string
          feedback?: string | null
          id?: string
          pitch?: string
          portfolio_url?: string | null
          reviewed_at?: string | null
          status?: string
          submission_url?: string | null
          submitted_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "challenge_applications_challenge_id_fkey"
            columns: ["challenge_id"]
            isOneToOne: false
            referencedRelation: "community_challenges"
            referencedColumns: ["id"]
          },
        ]
      }
      collective_comments: {
        Row: {
          content: string
          created_at: string
          entity_id: string
          entity_type: string
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          entity_id: string
          entity_type: string
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          entity_id?: string
          entity_type?: string
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      commission_invoices: {
        Row: {
          base_amount: number
          commission_amount: number
          commission_rate: number
          created_at: string
          currency: string
          due_date: string
          id: string
          invoice_number: string
          payment_record_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          base_amount: number
          commission_amount: number
          commission_rate?: number
          created_at?: string
          currency?: string
          due_date: string
          id?: string
          invoice_number: string
          payment_record_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          base_amount?: number
          commission_amount?: number
          commission_rate?: number
          created_at?: string
          currency?: string
          due_date?: string
          id?: string
          invoice_number?: string
          payment_record_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      commission_payments: {
        Row: {
          admin_notes: string | null
          amount: number
          created_at: string
          currency: string
          id: string
          invoice_id: string
          payment_provider: string | null
          provider_ref: string | null
          screenshot_url: string | null
          startup_id: string
          status: string
          submitted_at: string
          transaction_ref: string
          updated_at: string
          verified_at: string | null
          verified_by: string | null
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          amount: number
          created_at?: string
          currency?: string
          id?: string
          invoice_id: string
          payment_provider?: string | null
          provider_ref?: string | null
          screenshot_url?: string | null
          startup_id: string
          status?: string
          submitted_at?: string
          transaction_ref: string
          updated_at?: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Update: {
          admin_notes?: string | null
          amount?: number
          created_at?: string
          currency?: string
          id?: string
          invoice_id?: string
          payment_provider?: string | null
          provider_ref?: string | null
          screenshot_url?: string | null
          startup_id?: string
          status?: string
          submitted_at?: string
          transaction_ref?: string
          updated_at?: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Relationships: []
      }
      community_challenges: {
        Row: {
          category: string | null
          created_at: string
          created_by: string | null
          description: string | null
          end_date: string
          id: string
          is_active: boolean
          start_date: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          end_date?: string
          id?: string
          is_active?: boolean
          start_date?: string
          title: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          end_date?: string
          id?: string
          is_active?: boolean
          start_date?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      community_submissions: {
        Row: {
          builder_id: string
          challenge_id: string
          created_at: string
          id: string
          notes: string | null
          title: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          builder_id: string
          challenge_id: string
          created_at?: string
          id?: string
          notes?: string | null
          title: string
          url?: string | null
        }
        Update: {
          builder_id?: string
          challenge_id?: string
          created_at?: string
          id?: string
          notes?: string | null
          title?: string
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "community_submissions_challenge_id_fkey"
            columns: ["challenge_id"]
            isOneToOne: false
            referencedRelation: "community_challenges"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_milestones: {
        Row: {
          amount: number
          contract_id: string
          created_at: string
          currency: string
          description: string | null
          due_date: string | null
          id: string
          order_index: number
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          contract_id: string
          created_at?: string
          currency?: string
          description?: string | null
          due_date?: string | null
          id?: string
          order_index?: number
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          amount?: number
          contract_id?: string
          created_at?: string
          currency?: string
          description?: string | null
          due_date?: string | null
          id?: string
          order_index?: number
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      contract_reviews: {
        Row: {
          comment: string | null
          contract_id: string
          created_at: string
          id: string
          rating: number
          reviewee_id: string
          reviewer_id: string
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          contract_id: string
          created_at?: string
          id?: string
          rating: number
          reviewee_id: string
          reviewer_id: string
        }
        Update: {
          comment?: string | null
          contract_id?: string
          created_at?: string
          id?: string
          rating?: number
          reviewee_id?: string
          reviewer_id?: string
        }
        Relationships: []
      }
      contract_signatures: {
        Row: {
          contract_id: string
          id: string
          ip_address: string | null
          role: string
          signed_at: string
          signed_by: string
        }
        ComputedFields: never
        Insert: {
          contract_id: string
          id?: string
          ip_address?: string | null
          role: string
          signed_at?: string
          signed_by: string
        }
        Update: {
          contract_id?: string
          id?: string
          ip_address?: string | null
          role?: string
          signed_at?: string
          signed_by?: string
        }
        Relationships: []
      }
      contracts: {
        Row: {
          builder_id: string
          created_at: string
          currency: string
          document_url: string | null
          end_date: string | null
          escrow_amount: number | null
          escrow_balance: number
          escrow_funded: boolean | null
          escrow_funded_at: string | null
          escrow_provider: string | null
          escrow_screenshot_url: string | null
          escrow_transaction_ref: string | null
          founder_id: string
          id: string
          ip_assignment: boolean | null
          milestones: Json | null
          nda_included: boolean | null
          non_compete: boolean | null
          offer_id: string | null
          project_id: string
          start_date: string | null
          status: string
          terms: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          builder_id: string
          created_at?: string
          currency?: string
          document_url?: string | null
          end_date?: string | null
          escrow_amount?: number | null
          escrow_balance?: number
          escrow_funded?: boolean | null
          escrow_funded_at?: string | null
          escrow_provider?: string | null
          escrow_screenshot_url?: string | null
          escrow_transaction_ref?: string | null
          founder_id: string
          id?: string
          ip_assignment?: boolean | null
          milestones?: Json | null
          nda_included?: boolean | null
          non_compete?: boolean | null
          offer_id?: string | null
          project_id: string
          start_date?: string | null
          status?: string
          terms?: string | null
          updated_at?: string
        }
        Update: {
          builder_id?: string
          created_at?: string
          currency?: string
          document_url?: string | null
          end_date?: string | null
          escrow_amount?: number | null
          escrow_balance?: number
          escrow_funded?: boolean | null
          escrow_funded_at?: string | null
          escrow_provider?: string | null
          escrow_screenshot_url?: string | null
          escrow_transaction_ref?: string | null
          founder_id?: string
          id?: string
          ip_assignment?: boolean | null
          milestones?: Json | null
          nda_included?: boolean | null
          non_compete?: boolean | null
          offer_id?: string | null
          project_id?: string
          start_date?: string | null
          status?: string
          terms?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contracts_offer_id_fkey"
            columns: ["offer_id"]
            isOneToOne: false
            referencedRelation: "offers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      conversation_participants: {
        Row: {
          archived: boolean
          blocked: boolean
          conversation_id: string
          id: string
          joined_at: string
          last_read_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          archived?: boolean
          blocked?: boolean
          conversation_id: string
          id?: string
          joined_at?: string
          last_read_at?: string | null
          user_id: string
        }
        Update: {
          archived?: boolean
          blocked?: boolean
          conversation_id?: string
          id?: string
          joined_at?: string
          last_read_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      conversations: {
        Row: {
          context_id: string | null
          context_type: string | null
          created_at: string
          created_by: string | null
          id: string
          last_message_at: string | null
          type: string
        }
        ComputedFields: never
        Insert: {
          context_id?: string | null
          context_type?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          last_message_at?: string | null
          type?: string
        }
        Update: {
          context_id?: string | null
          context_type?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          last_message_at?: string | null
          type?: string
        }
        Relationships: []
      }
      deal_flow_interest: {
        Row: {
          builder_id: string
          created_at: string
          id: string
          post_id: string
        }
        ComputedFields: never
        Insert: {
          builder_id: string
          created_at?: string
          id?: string
          post_id: string
        }
        Update: {
          builder_id?: string
          created_at?: string
          id?: string
          post_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "deal_flow_interest_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "deal_flow_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      deal_flow_posts: {
        Row: {
          content: string
          created_at: string
          founder_id: string
          id: string
          raise_stage: string | null
          seeking_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          founder_id: string
          id?: string
          raise_stage?: string | null
          seeking_type?: string
          updated_at?: string
        }
        Update: {
          content?: string
          created_at?: string
          founder_id?: string
          id?: string
          raise_stage?: string | null
          seeking_type?: string
          updated_at?: string
        }
        Relationships: []
      }
      deliverables: {
        Row: {
          demo_url: string | null
          file_urls: string[] | null
          id: string
          milestone_id: string
          revision_number: number
          submitted_at: string
          submitted_by: string
          write_up: string | null
        }
        ComputedFields: never
        Insert: {
          demo_url?: string | null
          file_urls?: string[] | null
          id?: string
          milestone_id: string
          revision_number?: number
          submitted_at?: string
          submitted_by: string
          write_up?: string | null
        }
        Update: {
          demo_url?: string | null
          file_urls?: string[] | null
          id?: string
          milestone_id?: string
          revision_number?: number
          submitted_at?: string
          submitted_by?: string
          write_up?: string | null
        }
        Relationships: []
      }
      disputes: {
        Row: {
          contract_id: string
          created_at: string
          id: string
          milestone_id: string | null
          raised_by: string
          reason: string
          resolution: string | null
          resolved_at: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contract_id: string
          created_at?: string
          id?: string
          milestone_id?: string | null
          raised_by: string
          reason: string
          resolution?: string | null
          resolved_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          contract_id?: string
          created_at?: string
          id?: string
          milestone_id?: string | null
          raised_by?: string
          reason?: string
          resolution?: string | null
          resolved_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      educations: {
        Row: {
          achievements: string | null
          created_at: string
          degree: string | null
          end_year: number | null
          grade: string | null
          id: string
          institution: string
          specialization: string | null
          start_year: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          achievements?: string | null
          created_at?: string
          degree?: string | null
          end_year?: number | null
          grade?: string | null
          id?: string
          institution: string
          specialization?: string | null
          start_year?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          achievements?: string | null
          created_at?: string
          degree?: string | null
          end_year?: number | null
          grade?: string | null
          id?: string
          institution?: string
          specialization?: string | null
          start_year?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      employment_offers: {
        Row: {
          annual_ctc: number
          builder_id: string
          created_at: string
          custom_notes: string | null
          expires_at: string
          id: string
          job_title: string
          offer_letter_url: string | null
          office_location: string | null
          probation_months: number | null
          project_id: string
          reporting_manager: string | null
          responded_at: string | null
          sent_at: string | null
          start_date: string
          startup_id: string
          status: string
          submission_id: string
          work_location: string
        }
        ComputedFields: never
        Insert: {
          annual_ctc: number
          builder_id: string
          created_at?: string
          custom_notes?: string | null
          expires_at?: string
          id?: string
          job_title: string
          offer_letter_url?: string | null
          office_location?: string | null
          probation_months?: number | null
          project_id: string
          reporting_manager?: string | null
          responded_at?: string | null
          sent_at?: string | null
          start_date: string
          startup_id: string
          status?: string
          submission_id: string
          work_location: string
        }
        Update: {
          annual_ctc?: number
          builder_id?: string
          created_at?: string
          custom_notes?: string | null
          expires_at?: string
          id?: string
          job_title?: string
          offer_letter_url?: string | null
          office_location?: string | null
          probation_months?: number | null
          project_id?: string
          reporting_manager?: string | null
          responded_at?: string | null
          sent_at?: string | null
          start_date?: string
          startup_id?: string
          status?: string
          submission_id?: string
          work_location?: string
        }
        Relationships: [
          {
            foreignKeyName: "employment_offers_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employment_offers_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      engagements: {
        Row: {
          action: string
          created_at: string
          entity_id: string
          entity_type: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          entity_id: string
          entity_type: string
          id?: string
          user_id: string
        }
        Update: {
          action?: string
          created_at?: string
          entity_id?: string
          entity_type?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      escrow_ledger: {
        Row: {
          amount: number
          balance_after: number
          contract_id: string
          created_at: string
          created_by: string | null
          entry_type: string
          id: string
          milestone_id: string | null
          notes: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          balance_after: number
          contract_id: string
          created_at?: string
          created_by?: string | null
          entry_type: string
          id?: string
          milestone_id?: string | null
          notes?: string | null
        }
        Update: {
          amount?: number
          balance_after?: number
          contract_id?: string
          created_at?: string
          created_by?: string | null
          entry_type?: string
          id?: string
          milestone_id?: string | null
          notes?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "escrow_ledger_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "escrow_ledger_milestone_id_fkey"
            columns: ["milestone_id"]
            isOneToOne: false
            referencedRelation: "contract_milestones"
            referencedColumns: ["id"]
          },
        ]
      }
      experiences: {
        Row: {
          achievements: string | null
          company_name: string
          created_at: string
          description: string | null
          employment_type: string | null
          end_date: string | null
          id: string
          is_current: boolean
          role: string
          start_date: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          achievements?: string | null
          company_name: string
          created_at?: string
          description?: string | null
          employment_type?: string | null
          end_date?: string | null
          id?: string
          is_current?: boolean
          role: string
          start_date?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          achievements?: string | null
          company_name?: string
          created_at?: string
          description?: string | null
          employment_type?: string | null
          end_date?: string | null
          id?: string
          is_current?: boolean
          role?: string
          start_date?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      followed_startups: {
        Row: {
          builder_id: string
          created_at: string
          id: string
          startup_id: string
        }
        ComputedFields: never
        Insert: {
          builder_id: string
          created_at?: string
          id?: string
          startup_id: string
        }
        Update: {
          builder_id?: string
          created_at?: string
          id?: string
          startup_id?: string
        }
        Relationships: []
      }
      interviews: {
        Row: {
          builder_id: string
          builder_responded_at: string | null
          context_message: string | null
          created_at: string
          founder_id: string
          founder_notes: string | null
          id: string
          meeting_url: string | null
          outcome: string | null
          project_id: string
          reschedule_count: number
          scheduled_at: string | null
          status: string
          submission_id: string | null
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          builder_id: string
          builder_responded_at?: string | null
          context_message?: string | null
          created_at?: string
          founder_id: string
          founder_notes?: string | null
          id?: string
          meeting_url?: string | null
          outcome?: string | null
          project_id: string
          reschedule_count?: number
          scheduled_at?: string | null
          status?: string
          submission_id?: string | null
          type?: string
          updated_at?: string
        }
        Update: {
          builder_id?: string
          builder_responded_at?: string | null
          context_message?: string | null
          created_at?: string
          founder_id?: string
          founder_notes?: string | null
          id?: string
          meeting_url?: string | null
          outcome?: string | null
          project_id?: string
          reschedule_count?: number
          scheduled_at?: string | null
          status?: string
          submission_id?: string | null
          type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "interviews_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "interviews_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          body: string
          created_at: string
          id: string
          project_id: string | null
          read: boolean | null
          recipient_id: string
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          project_id?: string | null
          read?: boolean | null
          recipient_id: string
          sender_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          project_id?: string | null
          read?: boolean | null
          recipient_id?: string
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      messages_v2: {
        Row: {
          attachment_url: string | null
          content: string | null
          conversation_id: string
          created_at: string
          id: string
          message_type: string
          metadata: Json | null
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          attachment_url?: string | null
          content?: string | null
          conversation_id: string
          created_at?: string
          id?: string
          message_type?: string
          metadata?: Json | null
          sender_id: string
        }
        Update: {
          attachment_url?: string | null
          content?: string | null
          conversation_id?: string
          created_at?: string
          id?: string
          message_type?: string
          metadata?: Json | null
          sender_id?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          body: string | null
          created_at: string
          id: string
          is_read: boolean
          link: string | null
          notification_type: string | null
          read: boolean | null
          read_at: string | null
          related_entity_id: string | null
          related_entity_type: string | null
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          is_read?: boolean
          link?: string | null
          notification_type?: string | null
          read?: boolean | null
          read_at?: string | null
          related_entity_id?: string | null
          related_entity_type?: string | null
          title: string
          type: string
          user_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          is_read?: boolean
          link?: string | null
          notification_type?: string | null
          read?: boolean | null
          read_at?: string | null
          related_entity_id?: string | null
          related_entity_type?: string | null
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      offer_negotiations: {
        Row: {
          counter_rate: number | null
          counter_terms: string | null
          created_at: string
          id: string
          message: string | null
          offer_id: string
          proposed_by: string
          round: number
          status: string
        }
        ComputedFields: never
        Insert: {
          counter_rate?: number | null
          counter_terms?: string | null
          created_at?: string
          id?: string
          message?: string | null
          offer_id: string
          proposed_by: string
          round?: number
          status?: string
        }
        Update: {
          counter_rate?: number | null
          counter_terms?: string | null
          created_at?: string
          id?: string
          message?: string | null
          offer_id?: string
          proposed_by?: string
          round?: number
          status?: string
        }
        Relationships: []
      }
      offers: {
        Row: {
          builder_id: string
          compensation: number | null
          created_at: string
          currency: string
          custom_terms: string | null
          duration: string | null
          expires_at: string | null
          founder_id: string
          id: string
          milestones: Json | null
          notes: string | null
          offer_type: string | null
          project_id: string
          rate_type: string | null
          start_date: string | null
          status: string
          submission_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          builder_id: string
          compensation?: number | null
          created_at?: string
          currency?: string
          custom_terms?: string | null
          duration?: string | null
          expires_at?: string | null
          founder_id: string
          id?: string
          milestones?: Json | null
          notes?: string | null
          offer_type?: string | null
          project_id: string
          rate_type?: string | null
          start_date?: string | null
          status?: string
          submission_id?: string | null
          updated_at?: string
        }
        Update: {
          builder_id?: string
          compensation?: number | null
          created_at?: string
          currency?: string
          custom_terms?: string | null
          duration?: string | null
          expires_at?: string | null
          founder_id?: string
          id?: string
          milestones?: Json | null
          notes?: string | null
          offer_type?: string | null
          project_id?: string
          rate_type?: string | null
          start_date?: string | null
          status?: string
          submission_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "offers_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "offers_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_methods: {
        Row: {
          account_holder: string | null
          account_number: string | null
          bank_name: string | null
          created_at: string
          id: string
          ifsc: string | null
          is_default: boolean
          method_type: string
          updated_at: string
          upi_id: string | null
          user_id: string
          verified: boolean
        }
        ComputedFields: never
        Insert: {
          account_holder?: string | null
          account_number?: string | null
          bank_name?: string | null
          created_at?: string
          id?: string
          ifsc?: string | null
          is_default?: boolean
          method_type: string
          updated_at?: string
          upi_id?: string | null
          user_id: string
          verified?: boolean
        }
        Update: {
          account_holder?: string | null
          account_number?: string | null
          bank_name?: string | null
          created_at?: string
          id?: string
          ifsc?: string | null
          is_default?: boolean
          method_type?: string
          updated_at?: string
          upi_id?: string | null
          user_id?: string
          verified?: boolean
        }
        Relationships: []
      }
      payment_records: {
        Row: {
          builder_id: string
          confirmed_amount: number | null
          confirmed_at: string | null
          contract_id: string
          created_at: string
          currency: string
          declared_amount: number
          declared_at: string
          id: string
          milestone_id: string
          notes: string | null
          payment_method: string
          payment_provider: string | null
          provider_ref: string | null
          screenshot_url: string | null
          startup_id: string
          status: string
          transaction_ref: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          builder_id: string
          confirmed_amount?: number | null
          confirmed_at?: string | null
          contract_id: string
          created_at?: string
          currency?: string
          declared_amount: number
          declared_at?: string
          id?: string
          milestone_id: string
          notes?: string | null
          payment_method: string
          payment_provider?: string | null
          provider_ref?: string | null
          screenshot_url?: string | null
          startup_id: string
          status?: string
          transaction_ref: string
          updated_at?: string
        }
        Update: {
          builder_id?: string
          confirmed_amount?: number | null
          confirmed_at?: string | null
          contract_id?: string
          created_at?: string
          currency?: string
          declared_amount?: number
          declared_at?: string
          id?: string
          milestone_id?: string
          notes?: string | null
          payment_method?: string
          payment_provider?: string | null
          provider_ref?: string | null
          screenshot_url?: string | null
          startup_id?: string
          status?: string
          transaction_ref?: string
          updated_at?: string
        }
        Relationships: []
      }
      payments: {
        Row: {
          amount: number
          created_at: string
          currency: string
          id: string
          milestone_id: string
          payment_provider_id: string | null
          released_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          currency?: string
          id?: string
          milestone_id: string
          payment_provider_id?: string | null
          released_at?: string | null
          status?: string
        }
        Update: {
          amount?: number
          created_at?: string
          currency?: string
          id?: string
          milestone_id?: string
          payment_provider_id?: string | null
          released_at?: string | null
          status?: string
        }
        Relationships: []
      }
      placement_fees: {
        Row: {
          admin_verified_at: string | null
          annual_ctc: number
          builder_id: string
          created_at: string
          due_date: string
          employment_offer_id: string
          fee_amount: number
          fee_percent: number | null
          fee_type: string
          id: string
          invoice_number: string
          paid_at: string | null
          screenshot_url: string | null
          startup_id: string
          status: string
          transaction_ref: string | null
        }
        ComputedFields: never
        Insert: {
          admin_verified_at?: string | null
          annual_ctc: number
          builder_id: string
          created_at?: string
          due_date: string
          employment_offer_id: string
          fee_amount: number
          fee_percent?: number | null
          fee_type?: string
          id?: string
          invoice_number: string
          paid_at?: string | null
          screenshot_url?: string | null
          startup_id: string
          status?: string
          transaction_ref?: string | null
        }
        Update: {
          admin_verified_at?: string | null
          annual_ctc?: number
          builder_id?: string
          created_at?: string
          due_date?: string
          employment_offer_id?: string
          fee_amount?: number
          fee_percent?: number | null
          fee_type?: string
          id?: string
          invoice_number?: string
          paid_at?: string | null
          screenshot_url?: string | null
          startup_id?: string
          status?: string
          transaction_ref?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "placement_fees_employment_offer_id_fkey"
            columns: ["employment_offer_id"]
            isOneToOne: false
            referencedRelation: "employment_offers"
            referencedColumns: ["id"]
          },
        ]
      }
      platform_settings: {
        Row: {
          key: string
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          value: string
        }
        Update: {
          key?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          full_name: string | null
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id: string
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      project_invitations: {
        Row: {
          builder_id: string
          created_at: string
          founder_id: string
          id: string
          message: string | null
          project_id: string
          responded_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          builder_id: string
          created_at?: string
          founder_id: string
          id?: string
          message?: string | null
          project_id: string
          responded_at?: string | null
          status?: string
        }
        Update: {
          builder_id?: string
          created_at?: string
          founder_id?: string
          id?: string
          message?: string | null
          project_id?: string
          responded_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_invitations_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          archived_at: string | null
          budget: number | null
          category: string | null
          contract_type: string | null
          created_at: string
          ctc_confidential: boolean | null
          ctc_max: number | null
          ctc_min: number | null
          currency: string
          deadline: string | null
          deliverables: string | null
          description: string | null
          difficulty: string | null
          engagement_type: Database["public"]["Enums"]["engagement_type"]
          founder_id: string
          hire_locked: boolean
          id: string
          ip_agreement: boolean | null
          job_title: string | null
          location_type: string | null
          max_hires: number | null
          nda_required: boolean | null
          office_location: string | null
          probation_months: number | null
          requirements: string | null
          seniority_level: string | null
          short_description: string | null
          status: string
          tags: string[] | null
          timeline: string | null
          title: string
          updated_at: string
          visibility: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          budget?: number | null
          category?: string | null
          contract_type?: string | null
          created_at?: string
          ctc_confidential?: boolean | null
          ctc_max?: number | null
          ctc_min?: number | null
          currency?: string
          deadline?: string | null
          deliverables?: string | null
          description?: string | null
          difficulty?: string | null
          engagement_type?: Database["public"]["Enums"]["engagement_type"]
          founder_id: string
          hire_locked?: boolean
          id?: string
          ip_agreement?: boolean | null
          job_title?: string | null
          location_type?: string | null
          max_hires?: number | null
          nda_required?: boolean | null
          office_location?: string | null
          probation_months?: number | null
          requirements?: string | null
          seniority_level?: string | null
          short_description?: string | null
          status?: string
          tags?: string[] | null
          timeline?: string | null
          title: string
          updated_at?: string
          visibility?: string
        }
        Update: {
          archived_at?: string | null
          budget?: number | null
          category?: string | null
          contract_type?: string | null
          created_at?: string
          ctc_confidential?: boolean | null
          ctc_max?: number | null
          ctc_min?: number | null
          currency?: string
          deadline?: string | null
          deliverables?: string | null
          description?: string | null
          difficulty?: string | null
          engagement_type?: Database["public"]["Enums"]["engagement_type"]
          founder_id?: string
          hire_locked?: boolean
          id?: string
          ip_agreement?: boolean | null
          job_title?: string | null
          location_type?: string | null
          max_hires?: number | null
          nda_required?: boolean | null
          office_location?: string | null
          probation_months?: number | null
          requirements?: string | null
          seniority_level?: string | null
          short_description?: string | null
          status?: string
          tags?: string[] | null
          timeline?: string | null
          title?: string
          updated_at?: string
          visibility?: string
        }
        Relationships: []
      }
      resume_applications: {
        Row: {
          builder_id: string
          created_at: string
          extracted_text: string | null
          file_name: string | null
          id: string
          project_id: string
          resume_url: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          builder_id: string
          created_at?: string
          extracted_text?: string | null
          file_name?: string | null
          id?: string
          project_id: string
          resume_url: string
          status?: string
          updated_at?: string
        }
        Update: {
          builder_id?: string
          created_at?: string
          extracted_text?: string | null
          file_name?: string | null
          id?: string
          project_id?: string
          resume_url?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      room_posts: {
        Row: {
          author_id: string
          content: string
          converted_project_id: string | null
          created_at: string
          id: string
          parent_id: string | null
          room_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_id: string
          content: string
          converted_project_id?: string | null
          created_at?: string
          id?: string
          parent_id?: string | null
          room_id: string
          updated_at?: string
        }
        Update: {
          author_id?: string
          content?: string
          converted_project_id?: string | null
          created_at?: string
          id?: string
          parent_id?: string | null
          room_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "room_posts_converted_project_id_fkey"
            columns: ["converted_project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "room_posts_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "room_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      saved_builders: {
        Row: {
          builder_id: string
          created_at: string
          founder_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          builder_id: string
          created_at?: string
          founder_id: string
          id?: string
        }
        Update: {
          builder_id?: string
          created_at?: string
          founder_id?: string
          id?: string
        }
        Relationships: []
      }
      saved_projects: {
        Row: {
          id: string
          project_id: string
          saved_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          project_id: string
          saved_at?: string
          user_id: string
        }
        Update: {
          id?: string
          project_id?: string
          saved_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "saved_projects_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      startup_profiles: {
        Row: {
          banner_image: string | null
          bio: string | null
          company_name: string
          company_slug: string | null
          created_at: string
          founder_name: string | null
          hiring_status: string | null
          id: string
          industry: string | null
          location: string | null
          logo_url: string | null
          mission: string | null
          rating: number | null
          social_links: Json | null
          stage: string | null
          team_size: string | null
          total_projects: number | null
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          banner_image?: string | null
          bio?: string | null
          company_name: string
          company_slug?: string | null
          created_at?: string
          founder_name?: string | null
          hiring_status?: string | null
          id: string
          industry?: string | null
          location?: string | null
          logo_url?: string | null
          mission?: string | null
          rating?: number | null
          social_links?: Json | null
          stage?: string | null
          team_size?: string | null
          total_projects?: number | null
          updated_at?: string
          website?: string | null
        }
        Update: {
          banner_image?: string | null
          bio?: string | null
          company_name?: string
          company_slug?: string | null
          created_at?: string
          founder_name?: string | null
          hiring_status?: string | null
          id?: string
          industry?: string | null
          location?: string | null
          logo_url?: string | null
          mission?: string | null
          rating?: number | null
          social_links?: Json | null
          stage?: string | null
          team_size?: string | null
          total_projects?: number | null
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      submission_reviews: {
        Row: {
          created_at: string
          decided_at: string | null
          decision: string
          execution: number | null
          feasibility: number | null
          id: string
          innovation: number | null
          notes: string | null
          problem_fit: number | null
          reviewer_id: string
          score: number | null
          submission_id: string
          ux: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          decided_at?: string | null
          decision?: string
          execution?: number | null
          feasibility?: number | null
          id?: string
          innovation?: number | null
          notes?: string | null
          problem_fit?: number | null
          reviewer_id: string
          score?: number | null
          submission_id: string
          ux?: number | null
        }
        Update: {
          created_at?: string
          decided_at?: string | null
          decision?: string
          execution?: number | null
          feasibility?: number | null
          id?: string
          innovation?: number | null
          notes?: string | null
          problem_fit?: number | null
          reviewer_id?: string
          score?: number | null
          submission_id?: string
          ux?: number | null
        }
        Relationships: []
      }
      submissions: {
        Row: {
          ai_recommendation: string | null
          ai_score: number | null
          builder_id: string
          created_at: string
          demo_url: string | null
          description: string | null
          github_url: string | null
          id: string
          live_url: string | null
          notes: string | null
          portfolio_url: string | null
          project_id: string
          resume_url: string | null
          score: number | null
          status: string
          tech_stack: string[] | null
          title: string
          updated_at: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          ai_recommendation?: string | null
          ai_score?: number | null
          builder_id: string
          created_at?: string
          demo_url?: string | null
          description?: string | null
          github_url?: string | null
          id?: string
          live_url?: string | null
          notes?: string | null
          portfolio_url?: string | null
          project_id: string
          resume_url?: string | null
          score?: number | null
          status?: string
          tech_stack?: string[] | null
          title: string
          updated_at?: string
          video_url?: string | null
        }
        Update: {
          ai_recommendation?: string | null
          ai_score?: number | null
          builder_id?: string
          created_at?: string
          demo_url?: string | null
          description?: string | null
          github_url?: string | null
          id?: string
          live_url?: string | null
          notes?: string | null
          portfolio_url?: string | null
          project_id?: string
          resume_url?: string | null
          score?: number | null
          status?: string
          tech_stack?: string[] | null
          title?: string
          updated_at?: string
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "submissions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_status: {
        Row: {
          flagged_by: string | null
          reason: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          flagged_by?: string | null
          reason?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          flagged_by?: string | null
          reason?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_adjust_commission_invoice: {
        Args: { _action: string; _invoice_id: string; _notes?: string }
        Returns: undefined
      }
      admin_delete_user: { Args: { _user_id: string }; Returns: Json }
      admin_get_user_full: { Args: { _user_id: string }; Returns: Json }
      admin_resolve_escrow: {
        Args: {
          _contract_id: string
          _direction: string
          _milestone_id: string
        }
        Returns: undefined
      }
      admin_set_user_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: undefined
      }
      admin_set_user_status: {
        Args: {
          _notify?: boolean
          _reason?: string
          _status: string
          _user_id: string
        }
        Returns: undefined
      }
      admin_update_user_profile: {
        Args: { _patch: Json; _user_id: string }
        Returns: undefined
      }
      any_admin_exists: { Args: Record<PropertyKey, never>; Returns: boolean }
      bootstrap_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      builder_payment_status: {
        Args: { _builder_id: string }
        Returns: {
          has_method: boolean
          is_verified: boolean
        }[]
      }
      can_delete_project: { Args: { _project_id: string }; Returns: Json }
      challenge_application_count: {
        Args: { _challenge: string }
        Returns: number
      }
      confirm_payment_record: {
        Args: { _confirmed_amount: number; _id: string; _screenshot?: string }
        Returns: string
      }
      create_contract_from_offer: {
        Args: { _offer_id: string }
        Returns: string
      }
      fund_escrow: {
        Args: {
          _amount: number
          _contract_id: string
          _screenshot_url?: string
          _transaction_ref: string
        }
        Returns: string
      }
      get_builder_default_payment: {
        Args: { _builder_id: string }
        Returns: {
          account_holder: string
          account_number_masked: string
          bank_name: string
          ifsc: string
          method_type: string
          upi_id: string
          verified: boolean
        }[]
      }
      get_collective_like_counts: {
        Args: { _entity_ids: string[] }
        Returns: {
          entity_id: string
          like_count: number
        }[]
      }
      get_escrow_summary: {
        Args: { _contract_id: string }
        Returns: {
          current_balance: number
          milestone_count: number
          released_count: number
          total_funded: number
          total_released: number
        }[]
      }
      get_my_builder_phone: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_or_create_direct_conversation: {
        Args: { _other_user: string }
        Returns: string
      }
      get_project_submission_counts: {
        Args: { _ids: string[] }
        Returns: {
          count: number
          project_id: string
        }[]
      }
      get_proof_feed: {
        Args: { _category?: string; _limit?: number }
        Returns: {
          builder_avatar: string
          builder_id: string
          builder_name: string
          category: string
          created_at: string
          project_id: string
          project_title: string
          submission_id: string
          submission_title: string
          summary: string
        }[]
      }
      get_startup_stats: {
        Args: { _founder_id: string }
        Returns: {
          active_projects: number
          total_spend: number
          total_submissions: number
          unique_builders: number
        }[]
      }
      get_user_role: {
        Args: { _user_id: string }
        Returns: Database["public"]["Enums"]["app_role"]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      invite_agent_builders: {
        Args: {
          _builder_ids: string[]
          _founder_id: string
          _thread_id: string
        }
        Returns: Json
      }
      is_challenge_creator: {
        Args: { _challenge: string; _user: string }
        Returns: boolean
      }
      is_conversation_participant: {
        Args: { _conv: string; _user: string }
        Returns: boolean
      }
      log_audit: {
        Args: {
          _action: string
          _entity_id?: string
          _entity_type?: string
          _metadata?: Json
        }
        Returns: string
      }
      mask_account: { Args: { _acc: string }; Returns: string }
      post_agent_project: {
        Args: { _founder_id: string; _thread_id: string }
        Returns: Json
      }
      raise_dispute: {
        Args: { _milestone_id: string; _reason: string }
        Returns: string
      }
      record_escrow_release: {
        Args: {
          _admin_resolution?: boolean
          _contract_id: string
          _milestone_id: string
        }
        Returns: string
      }
      release_escrow_for_milestone: {
        Args: { _milestone_id: string }
        Returns: string
      }
      reset_agent_thread: {
        Args: { _founder_id: string; _thread_id: string }
        Returns: Json
      }
      resolve_dispute: {
        Args: { _direction: string; _dispute_id: string; _resolution: string }
        Returns: undefined
      }
      send_notification: {
        Args: {
          _body?: string
          _link?: string
          _title: string
          _type: string
          _user_id: string
        }
        Returns: string
      }
      set_my_builder_phone: { Args: { _phone: string }; Returns: undefined }
      update_agent_thread: {
        Args: {
          _founder_id: string
          _stage?: number
          _stats_patch?: Json
          _thread_id: string
        }
        Returns: Json
      }
      user_has_any_role: { Args: { _uid: string }; Returns: boolean }
      verify_commission_payment: {
        Args: { _approve: boolean; _notes?: string; _payment_id: string }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "startup" | "builder" | "super_admin"
      engagement_type: "project_hire" | "hire_to_build"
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
      app_role: ["admin", "startup", "builder", "super_admin"],
      engagement_type: ["project_hire", "hire_to_build"],
    },
  },
} as const
