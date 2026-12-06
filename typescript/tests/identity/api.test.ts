import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { IdentityApi, Person } from "../../src/identity/api.js";
import { Demographic } from "../../src/identity/demographic.js";
import dotenv from "dotenv";

dotenv.config({ path: "../.env" });
const identityApi = new IdentityApi();

const demographic: Demographic = {
  firstName: "John",
  lastName: "Doe",
  dob: "1980-01-01",
  gender: "male",
};

const defaultSource = "source";

const blindedDemographic = {
  data:
    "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",
  version: 1,
};

async function createTestingRecord(identifier: string): Promise<Person> {
  const addResponse = await identityApi.addOrUpdateRecord({
    source: defaultSource,
    identifier,
    demographic,
  });
  return addResponse.matchedPerson;
}

async function createRandomRecord(): Promise<{ person: Person; identifier: string }> {
  const identifier = Math.random().toString(36).substring(7);
  const person = await createTestingRecord(identifier);
  return { person, identifier };
}

describe("Identity API", () => {
  it("addOrUpdateRecord should add a new record", async () => {
    const addResponse = await identityApi.addOrUpdateRecord({
      source: defaultSource,
      identifier: Math.random().toString(36).substring(7),
      demographic,
    });

    expect(addResponse.matchedPerson).toBeDefined();
    expect(addResponse.matchedPerson.id).toBeDefined();
  });

  it("addOrUpdateRecord with url unsafe identifier should add record", async () => {
    const addResponse = await identityApi.addOrUpdateRecord({
      source: defaultSource,
      identifier: Math.random().toString(36).substring(7) + "+/=",
      demographic,
    });

    expect(addResponse.matchedPerson).toBeDefined();
    expect(addResponse.matchedPerson.id).toBeDefined();
  });

  it("addOrUpdateBlindedRecord should add a new record", async () => {
    const addResponse = await identityApi.addOrUpdateBlindedRecord({
      source: defaultSource,
      identifier: Math.random().toString(36).substring(7),
      blindedDemographic,
    });

    expect(addResponse.matchedPerson).toBeDefined();
    expect(addResponse.matchedPerson.id).toBeDefined();
  });

  it("addOrUpdateBlindedRecord with url unsafe identifier should add record", async () => {
    const addResponse = await identityApi.addOrUpdateBlindedRecord({
      source: defaultSource,
      identifier: Math.random().toString(36).substring(7),
      blindedDemographic,
    });

    expect(addResponse.matchedPerson).toBeDefined();
    expect(addResponse.matchedPerson.id).toBeDefined();
  });

  it("getPersonByRecord should get a person by record", async () => {
    const { person, identifier } = await createRandomRecord();

    const getResponse = await identityApi.getPersonByRecord({
      source: defaultSource,
      identifier,
    });

    expect(getResponse).toEqual(person);
  });

  it("getPersonByID should get a person by ID", async () => {
    const { person } = await createRandomRecord();

    const getResponse = await identityApi.getPersonByID({
      id: person.id,
    });

    expect(getResponse.id).toEqual(person.id);
  });

  it("matchDemographics should match demographics", async () => {
    const matchResponse = await identityApi.matchDemographics(demographic);

    expect(matchResponse).toBeDefined();
  });

  it("matchBlindedDemographics should match blinded demographics", async () => {
    const matchResponse = await identityApi.matchBlindedDemographics(blindedDemographic);

    expect(matchResponse).toBeDefined();
  });

  it("deleteRecord should delete a record", async () => {
    const { person, identifier } = await createRandomRecord();

    const deleteResponse = await identityApi.deleteRecord({
      source: defaultSource,
      identifier,
    });

    expect(deleteResponse.changedPersons.map((changedPerson) => changedPerson.id)).toContain(person.id);
  });

  it("addMatchGuidance should add match guidance", async () => {
    const { person: firstPerson, identifier: firstIdentifier } = await createRandomRecord();
    const { person: secondPerson, identifier: secondIdentifier } = await createRandomRecord();

    const addMatchGuidanceResponse = await identityApi.addMatchGuidance({
      recordOne: { source: defaultSource, identifier: firstIdentifier },
      recordTwo: { source: defaultSource, identifier: secondIdentifier },
      action: "Match",
      comment: "Test",
    });

    expect(addMatchGuidanceResponse.changedPersons.map((changedPerson) => changedPerson.id)).toContain(firstPerson.id);
    expect(addMatchGuidanceResponse.changedPersons.map((changedPerson) => changedPerson.id)).toContain(secondPerson.id);
  });

  it("removeMatchGuidance should remove match guidance", async () => {
    const { person: firstPerson, identifier: firstIdentifier } = await createRandomRecord();
    const { person: secondPerson, identifier: secondIdentifier } = await createRandomRecord();
    const recordOne = { source: defaultSource, identifier: firstIdentifier };
    const recordTwo = { source: defaultSource, identifier: secondIdentifier };

    await identityApi.addMatchGuidance({
      recordOne,
      recordTwo,
      action: "Match",
      comment: "Add for removal test",
    });

    const removeMatchGuidanceResponse = await identityApi.removeMatchGuidance({
      recordOne,
      recordTwo,
      comment: "Removal Test",
    });

    expect(
      removeMatchGuidanceResponse.changedPersons
        .map((changedPerson) => changedPerson.id)
        .some((id) => [firstPerson.id, secondPerson.id].includes(id)),
    ).toBeTruthy();
  });
});

describe.skipIf(!process.env.ORCHESTRATE_IDENTITY_METRICS_KEY)("Identity Metrics API", () => {
  beforeAll(async () => {
    await createRandomRecord();
  });

  it("should have identifier metrics", async () => {
    const identifierMetricsResponse = await identityApi.monitoring.identifierMetrics();

    expect(new Date(identifierMetricsResponse.refreshed).getUTCDate()).toBeDefined();
    expect(identifierMetricsResponse.totalRecordCount).toBeGreaterThan(0);
    expect(identifierMetricsResponse.totalPersonCount).toBeGreaterThan(0);
    expect(identifierMetricsResponse.globalMetricsRecords).toBeDefined();
    expect(identifierMetricsResponse.globalMetricsRecords[0].source).toBe("");
    expect(identifierMetricsResponse.summaryMetricsRecords).toBeDefined();
    expect(
      identifierMetricsResponse.summaryMetricsRecords.find((record) => record.source === defaultSource)?.source,
    ).toBe(defaultSource);
    expect(identifierMetricsResponse.sourceTotals).toBeDefined();
  });

  it("should return overlap metrics", async () => {
    const overlapMetricsResponse = await identityApi.monitoring.overlapMetrics();

    expect(overlapMetricsResponse).toBeDefined();
    expect(overlapMetricsResponse.datasourceOverlapRecords).toBeDefined();
    expect(overlapMetricsResponse.datasourceOverlapRecords.length).toBeGreaterThan(0);
  });
});

describe("validateMatch", () => {
  let statelessIdentityApi: IdentityApi;
  beforeAll(() => {
    const apiKey = process.env.ORCHESTRATE_API_KEY?.trim();
    if (!apiKey) {
      throw new Error("validateMatch requires ORCHESTRATE_API_KEY");
    }
    vi.stubEnv("ORCHESTRATE_IDENTITY_METRICS_KEY", undefined);
    statelessIdentityApi = new IdentityApi({
      url: process.env.ORCHESTRATE_TEST_STATELESS_IDENTITY_URL || "https://api.careevolutionapi.com/identitylite",
      apiKey,
    });
  });
  afterAll(() => vi.unstubAllEnvs());

  it("should match identical demographics", async () => {
    const response = await statelessIdentityApi.validateMatch(demographic, demographic);

    expect(response.result).toBe("MATCH");
    expect(response.matchReason).toBeTruthy();
    expect(response.noMatchReason ?? null).toBeNull();
  });

  it.each([false, true])("should return no-match details with reverse records %s", async (reverseRecords) => {
    const otherDemographic: Demographic = {
      firstName: "SyntheticBeta",
      lastName: "SyntheticPatient",
      dob: "1962-11-23",
      gender: "male",
      email: "synthetic@example.test",
    };
    const [first, second] = reverseRecords ? [otherDemographic, demographic] : [demographic, otherDemographic];

    const response = await statelessIdentityApi.validateMatch(first, second);

    expect(response.result).toBe("NO_MATCH");
    expect(response.matchReason ?? null).toBeNull();
    expect(response.noMatchReason?.differentFields).toContain("DOB");
    expect(response.noMatchReason?.exactFields).toContain("Gender");
    const missingFields = reverseRecords
      ? response.noMatchReason?.recordBMissingFields
      : response.noMatchReason?.recordAMissingFields;
    expect(missingFields).toContain("Email");
  });
});
