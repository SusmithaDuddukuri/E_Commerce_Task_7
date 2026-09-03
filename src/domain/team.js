export function teamCoverage(people = [], assignments = {}) {
  return people.map(person => ({
    name: person.name,
    assignments: Number(assignments[person.name] || 0),
  }));
}
