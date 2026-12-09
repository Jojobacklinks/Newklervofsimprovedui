export const SAMPLE_ADDRESS = '123 Main Street, Anytown, TX 78634';
export const SAMPLE_EMAIL = 'name@example.com';
export const SAMPLE_PHONE = '(555) 555-5555';

export function readStoredServicePlans() {
  const storage = window.localStorage;
  const key = 'klervo-service-plans';
  const plans = JSON.parse(storage.getItem(key) || 'null');
  if (!Array.isArray(plans)) return null;

  const migrationKey = 'klervo-service-plans-sample-contact-v1';
  if (storage.getItem(migrationKey)) return plans;

  // The initial portfolio uses fixed IDs. Plans added in the app use generated IDs.
  const updatedPlans = plans.map(plan =>
    /^S-10[1-6]$/.test(plan?.id)
      ? { ...plan, clientEmail: SAMPLE_EMAIL, phone: SAMPLE_PHONE, propertyAddress: SAMPLE_ADDRESS }
      : plan,
  );
  try {
    storage.setItem(key, JSON.stringify(updatedPlans));
    storage.setItem(migrationKey, '1');
  } catch {
    // Use the updated sample contacts for this session if storage cannot be written.
  }
  return updatedPlans;
}
