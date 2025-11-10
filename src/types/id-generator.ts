/**
 * 아이디 생성기 관련 타입 정의
 */

export type IdGeneratorStyle = 'casual' | 'professional' | 'gaming' | 'creative';

export type IdGeneratorRequest = {
  keyword: string;
  style?: IdGeneratorStyle;
  count?: number;
};

export type IdGeneratorResponse = {
  keyword: string;
  style: IdGeneratorStyle;
  usernames: string[];
};

export type IdGeneratorFormData = {
  keyword: string;
  style: IdGeneratorStyle;
};
