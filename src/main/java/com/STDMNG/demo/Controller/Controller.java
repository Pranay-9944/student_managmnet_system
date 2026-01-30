package com.STDMNG.demo.Controller;

import com.STDMNG.demo.Service.studentservice;
import com.STDMNG.demo.model.entity.Student;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin(origins = "http://localhost:5173")


@RestController
@RequestMapping("/api/students")
public class Controller {

    @Autowired
    private studentservice studentservice;

    @GetMapping
    public List<Student> getAllStudents() {
        return studentservice.getallstudent();
    }

    @PostMapping
    public Student createStudent(@RequestBody Student student) {
        return studentservice.save(student);
    }
    @PutMapping("/{id}")
    public Student updateStudent(
            @PathVariable int id,
            @RequestBody Student updatedStudent
    ) {
        return studentservice.update(id, updatedStudent);
    }
    @GetMapping("/{id}")
    public Student getStudentById(@PathVariable int id) {
        return studentservice.getStudentById(id);
    }

}
