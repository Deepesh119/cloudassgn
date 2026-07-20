const FIRST_NAMES = [
  'Aarav', 'Priya', 'Rohan', 'Ananya', 'Vikram', 'Neha', 'Arjun', 'Isha',
  'Kabir', 'Meera', 'Aditya', 'Sana', 'Dev', 'Riya', 'Kunal', 'Pooja',
  'James', 'Emma', 'Liam', 'Olivia', 'Noah', 'Sophia', 'Ethan', 'Ava',
]

const LAST_NAMES = [
  'Sharma', 'Patel', 'Singh', 'Gupta', 'Reddy', 'Nair', 'Mehta', 'Joshi',
  'Smith', 'Johnson', 'Brown', 'Davis', 'Wilson', 'Taylor', 'Anderson', 'Lee',
]

const DEPARTMENTS = [
  'Engineering', 'Product', 'Design', 'Marketing', 'Sales', 'Finance', 'HR', 'Ops',
]

const ROLES = [
  'Software Engineer', 'Senior Engineer', 'Product Manager', 'Designer',
  'Analyst', 'Account Executive', 'HR Specialist', 'Ops Lead',
]

const CITIES = [
  'Bengaluru', 'Mumbai', 'Delhi', 'Hyderabad', 'Pune', 'Chennai',
  'Austin', 'Seattle', 'London', 'Berlin', 'Toronto', 'Singapore',
]

function pick(arr, i) {
  return arr[i % arr.length]
}

export function generateEmployees(count = 20) {
  const rows = new Array(count)

  for (let i = 0; i < count; i++) {
    const first = pick(FIRST_NAMES, i * 7 + 3)
    const last = pick(LAST_NAMES, i * 11 + 5)
    const dept = pick(DEPARTMENTS, i * 3)
    const role = pick(ROLES, i * 5 + 1)
    const city = pick(CITIES, i * 13 + 2)
    const salary = 40000 + ((i * 1379) % 160000)
    const quantity = 1 + ((i * 17) % 500)

    rows[i] = {
      id: i + 1,
      name: `${first} ${last}`,
      email: `${first.toLowerCase()}.${last.toLowerCase()}${i + 1}@example.com`,
      department: dept,
      role,
      city,
      salary,
      quantity,
    }
  }

  return rows
}

export const COLUMNS = [
  { key: 'id', label: 'ID', type: 'number', editable: false, width: 72 },
  { key: 'name', label: 'Name', type: 'text', editable: true, width: 160 },
  { key: 'email', label: 'Email', type: 'text', editable: true, width: 240 },
  { key: 'department', label: 'Department', type: 'text', editable: true, width: 130 },
  { key: 'role', label: 'Role', type: 'text', editable: true, width: 160 },
  { key: 'city', label: 'City', type: 'text', editable: true, width: 120 },
  { key: 'salary', label: 'Salary', type: 'number', editable: true, width: 110 },
  { key: 'quantity', label: 'Qty', type: 'number', editable: true, width: 80 },
]
