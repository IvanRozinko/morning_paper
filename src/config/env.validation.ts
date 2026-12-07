import { plainToInstance } from "class-transformer";
import { IsDefined, IsInt, IsString, Max, Min, validateSync } from "class-validator";


class EnvironmentVariables {
  @IsDefined()
  @IsInt() 
  @Min(1000)
  RSS_TIMEOUT_MS: number;
  
  @IsInt()
  @Min(1)
  @Max(65535)
  PORT: number;

  @IsDefined()
  @IsString()
  DATABASE_URL: string;
}

export function validate(config: Record<string, unknown>) {
  const validated = plainToInstance(EnvironmentVariables, config, { enableImplicitConversion: true });
  const errors = validateSync(validated);
  if (errors.length > 0) {
    throw new Error(errors.toString());
  }
    return validated;
}