export type CollegeSearchItem = {
  school_id: string;
  school_name: string;
  city: string | null;
  state: string | null;
  coverage_status: string | null;
};

export type CollegeSearchResponse = {
  query: string;
  count: number;
  source: string;
  source_url: string;
  results: CollegeSearchItem[];
};
