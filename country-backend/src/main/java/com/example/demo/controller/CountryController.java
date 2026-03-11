package com.example.demo.controller;

import com.example.demo.model.Country;
import com.example.demo.service.CountryService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/countries")
@CrossOrigin
public class CountryController {

    private final CountryService service;

    public CountryController(CountryService service){
        this.service=service;
    }

    @GetMapping
    public List<Country> getCountries(){
        return service.getCountries();
    }

}