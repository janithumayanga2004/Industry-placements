package com.example.demo.service;

import com.example.demo.model.Country;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;

@Service
public class CountryService {

    private List<Country> cache = new ArrayList<>();
    private long lastFetch = 0;

    public List<Country> getCountries(){

        long now = System.currentTimeMillis();

        if(cache.isEmpty() || now-lastFetch > 600000){

            String url="https://restcountries.com/v3.1/all";

            RestTemplate restTemplate=new RestTemplate();

            List<Map<String,Object>> response =
                    restTemplate.getForObject(url,List.class);

            List<Country> result = new ArrayList<>();

            for(Map<String,Object> data:response){

                Map nameMap=(Map)data.get("name");
                String name=(String)nameMap.get("common");

                List capitalList=(List)data.get("capital");
                String capital=capitalList!=null ? capitalList.get(0).toString():"";

                String region=(String)data.get("region");

                Integer population=(Integer)data.get("population");

                Map flags=(Map)data.get("flags");
                String flag=(String)flags.get("png");

                result.add(new Country(name,capital,region,population,flag));
            }

            cache=result;
            lastFetch=now;
        }

        return cache;
    }
}