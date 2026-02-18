import React from 'react';
import './App.css';

// Base Person Class
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  getDetails() {
    return `Hello, my name is ${this.name}.`;
  }
}

// Student Subclass (Inheritance)
class Student extends Person {
  constructor(name, age, major) {
    super(name, age);
    this.major = major;
  }
  // Method Overriding (Polymorphism)
  getDetails() {
    return `Hello, my name is ${this.name} and I'm studying ${this.major}.`;
  }
}

// Teacher Subclass
class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }
  getDetails() {
    return `Hello, my name is Dr. ${this.name} and I teach ${this.subject}.`;
  }
}

function App() {
  // Creating instances to demonstrate the hierarchy
  const users = [
    new Person("Alex Johnson", 30),
    new Student("Emma Watson", 20, "Computer Science"),
    new Teacher("James Wilson", 45, "Mathematics")
  ];

  return (
    <div className="hierarchy-container">
      <h1>Person Class Hierarchy</h1>
      {users.map((user, index) => (
        <div key={index} className="person-card">
          <h2>{user.name} ({user.constructor.name})</h2>
          <p><strong>Age:</strong> {user.age}</p>
          <p className="description"><em>{user.getDetails()}</em></p>
          {user.major && <p><strong>Major:</strong> {user.major}</p>}
          {user.subject && <p><strong>Teaching:</strong> {user.subject}</p>}
        </div>
      ))}
    </div>
  );
}

export default App;