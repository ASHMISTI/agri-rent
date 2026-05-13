<?php
// api/equipment.php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

$equipment = [
    [
        "id" => 1,
        "name" => "Tractor John Deere",
        "type" => "Tractor",
        "price_per_day" => 150,
        "availability" => true
    ],
    [
        "id" => 2,
        "name" => "Harvester Combine",
        "type" => "Harvester",
        "price_per_day" => 300,
        "availability" => false
    ],
    [
        "id" => 3,
        "name" => "Rotavator",
        "type" => "Tillage",
        "price_per_day" => 50,
        "availability" => true
    ]
];

echo json_encode($equipment);
?>
