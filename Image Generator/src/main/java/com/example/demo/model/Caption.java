package com.example.demo.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
public class Caption {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String imageName;

    @Column(length = 1000)
    private String caption;
}