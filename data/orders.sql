-- write a sql script to insert the orders data into database
-- customer_id, status, payment_link, notes, items

insert into orders (customer_id, status, payment_link, notes, items)values (1, 'pending', 'https://example.com', 'Notes', '[{id: "1", customer_id: 1, name: "test1", priceId: "1", quantity: 1}]');
insert into orders (customer_id, status, payment_link, notes, items)values (2, 'pending', 'https://example.com', 'Notes', '[{id: "2", customer_id: 2, name: "test2", priceId: "2", quantity: 2}]');
insert into orders (customer_id, status, payment_link, notes, items)values (3, 'pending', 'https://example.com', 'Notes', '[{id: "3", customer_id: 3, name: "test3", priceId: "3", quantity: 3}]');