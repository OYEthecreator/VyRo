

const wait = (duration) => new Promise((resolve) => setTimeout(resolve, duration))

export async function understandNeed(description) {
  await wait(850)
  const normalized = description.toLowerCase()
  if (normalized.includes("tap") || normalized.includes("pipe") || normalized.includes("plumb")) {
    return { capability: "Plumbing repair", detail: "Leak diagnosis and kitchen tap repair" }
  }
  if (normalized.includes("clean")) {
    return { capability: "Home cleaning", detail: "Residential cleaning and home care" }
  }
  if (normalized.includes("car") || normalized.includes("mechanic")) {
    return { capability: "Vehicle repair", detail: "Local mechanic and vehicle servicing" }
  }
  if (normalized.includes("fridge") || normalized.includes("appliance")) {
    return { capability: "Appliance repair", detail: "Refrigeration and household appliance repair" }
  }
  return { capability: "Local service", detail: "A specialist for your request" }
}

export async function findMockMatches() {
  await wait(1300)
  return providers
}
