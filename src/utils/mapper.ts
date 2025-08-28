import { InputData, Mapping, PipedrivePerson } from "../types";

export function mapInputToPipedrive(
  inputData: InputData,
  mappings: Mapping[]
): PipedrivePerson {
  const personPayload: PipedrivePerson = {};

  for (const map of mappings) {
    const value = inputData[map.inputKey];
    if (value !== undefined && value !== null) {
      personPayload[map.pipedriveKey] = value;
    }
  }

  return personPayload;
}
