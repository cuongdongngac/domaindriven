---
title: "Associations"
description: "Quan hệ kết hợp (associations)"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 5: Diễn đạt mô hình bằng phần mềm</span><span class=\"nav-en\">Chapter 5: A Model Expressed in Software</span></span>"
  link: "/ch05/chapter-intro"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Entity — đối tượng tham chiếu</span><span class=\"nav-en\">ENTITIES (A.K.A. REFERENCE OBJECTS)</span></span>"
  link: "/ch05/entities-a-k-a-reference-objects"
---

<BiHeading anchor="associations" en="Associations" vi="Quan hệ kết hợp (associations)" />

<Parallel>
<template #en>

The interaction between modeling and implementation is particularly tricky with the associations between objects.

</template>
<template #vi>

Sự tương tác giữa mô hình hóa và cài đặt đặc biệt phức tạp với các quan hệ kết hợp (associations) giữa các đối tượng.

</template>
</Parallel>

<Parallel>
<template #en>

For every traversable association in the model, there is a mechanism in the software with the same properties.

</template>
<template #vi>

Với mỗi association có thể duyệt qua trong model, đều có một cơ chế tương ứng trong phần mềm với các thuộc tính như nhau.

</template>
</Parallel>

<Parallel>
<template #en>

A model that shows an association between a customer and a sales representative corresponds to two things. On one hand, it abstracts a relationship developers deemed relevant between two real people. On the other hand, it corresponds to an object pointer between two Java objects, or an encapsulation of a database lookup, or some comparable implementation.

</template>
<template #vi>

Một model biểu diễn association giữa khách hàng và đại diện bán hàng tương ứng với hai thứ. Một mặt, nó trừu tượng hóa một quan hệ mà các lập trình viên cho là liên quan giữa hai người thật. Mặt khác, nó tương ứng với một con trỏ đối tượng giữa hai đối tượng Java, hay một đóng gói của một thao tác tra cứu cơ sở dữ liệu, hoặc một cài đặt tương đương nào đó.

</template>
</Parallel>

<Parallel>
<template #en>

For example, a one-to-many association might be implemented as a collection in an instance variable. But the design is not necessarily so direct. There may be no collection; an accessor method may query a database to find the appropriate records and instantiate objects based on them. Both of these designs would reflect the same model. The design has to specify a particular traversal mechanism whose behavior is consistent with the association in the model.

</template>
<template #vi>

Ví dụ, một association một-nhiều có thể được cài đặt dưới dạng một collection trong một biến instance. Nhưng thiết kế không nhất thiết phải trực tiếp như vậy. Có thể không có collection nào cả; một phương thức truy cập có thể truy vấn cơ sở dữ liệu để tìm các bản ghi thích hợp và khởi tạo các đối tượng dựa trên chúng. Cả hai thiết kế này đều phản ánh cùng một model. Thiết kế phải chỉ định một cơ chế duyệt cụ thể mà hành vi của nó nhất quán với association trong model.

</template>
</Parallel>

<Parallel>
<template #en>

In real life, there are lots of many-to-many associations, and a great number are naturally bidirectional. The same tends to be true of early forms of a model as we brainstorm and explore the domain. But these general associations complicate implementation and maintenance. Furthermore, they communicate very little about the nature of the relationship.

</template>
<template #vi>

Trong thực tế, có rất nhiều association nhiều-nhiều, và phần lớn tự nhiên là hai chiều. Điều tương tự cũng thường đúng với các dạng sơ khai của một model khi chúng ta brainstorm và khám phá domain. Nhưng những association tổng quát này làm phức tạp cài đặt và bảo trì. Hơn nữa, chúng truyền đạt rất ít về bản chất của quan hệ.

</template>
</Parallel>

<Parallel>
<template #en>

There are at least three ways of making associations more tractable.

</template>
<template #vi>

Có ít nhất ba cách để làm cho các association trở nên dễ xử lý hơn.

</template>
</Parallel>

<Parallel>
<template #en>

1. Imposing a traversal direction
2. Adding a qualifier, effectively reducing multiplicity
3. Eliminating nonessential associations

</template>
<template #vi>

1. Áp đặt một chiều duyệt
2. Thêm một qualifier, giúp giảm hiệu quả số lượng quan hệ
3. Loại bỏ các association không thiết yếu

</template>
</Parallel>

<Parallel>
<template #en>

It is important to constrain relationships as much as possible. A bidirectional association means that both objects can be understood only together. When application requirements do not call for traversal in both directions, adding a traversal direction reduces interdependence and simplifies the design. Understanding the domain may reveal a natural directional bias.

</template>
<template #vi>

Điều quan trọng là ràng buộc các quan hệ càng nhiều càng tốt. Một association hai chiều có nghĩa là cả hai đối tượng chỉ có thể được hiểu khi đặt cạnh nhau. Khi yêu cầu ứng dụng không đòi hỏi duyệt theo cả hai chiều, việc thêm một chiều duyệt sẽ giảm sự phụ thuộc lẫn nhau và đơn giản hóa thiết kế. Hiểu rõ domain có thể tiết lộ một xu hướng chiều tự nhiên.

</template>
</Parallel>

<Parallel>
<template #en>

The United States has had many presidents, as have many other countries. This is a bidirectional, one-to-many relationship. Yet we seldom would start out with the name "George Washington" and ask, "Of which country was he president?" Pragmatically, we can reduce the relationship to a unidirectional association, traversable from country to president. This refinement actually reflects insight into the domain, as well as making a more practical design. It captures the understanding that one direction of the association is much more meaningful and important than the other. It keeps the "Person" class independent of the far less fundamental concept of "President."

</template>
<template #vi>

Hoa Kỳ đã có nhiều tổng thống, cũng như nhiều quốc gia khác. Đây là một quan hệ hai chiều, một-nhiều. Tuy nhiên, chúng ta hiếm khi bắt đầu từ tên "George Washington" và hỏi "Ông ấy là tổng thống của quốc gia nào?" Trên thực tế, chúng ta có thể giảm quan hệ này thành một association một chiều, có thể duyệt từ quốc gia đến tổng thống. Sự tinh chỉnh này thực ra phản ánh hiểu biết về domain, đồng thời tạo ra một thiết kế thực tế hơn. Nó nắm bắt được sự hiểu biết rằng một chiều của association có ý nghĩa và quan trọng hơn nhiều so với chiều kia. Nó giữ cho class "Person" độc lập với khái niệm "President" ít nền tảng hơn nhiều.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="5.1">Figure 5.1</FigRef> Some traversal directions reflect a natural bias in the domain.

</template>
<template #vi>

<FigRef figs="5.1">Hình 5.1</FigRef> Một số chiều duyệt phản ánh xu hướng tự nhiên trong domain.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="5.2">Figure 5.2</FigRef> Constrained associations communicate more knowledge and are more practical designs.

</template>
<template #vi>

<FigRef figs="5.2">Hình 5.2</FigRef> Các association bị ràng buộc truyền đạt nhiều tri thức hơn và là những thiết kế thực tế hơn.

</template>
</Parallel>

<figure id="fig-5-2" data-figs="5.2">
  <img src="/figs/ch05/fig-5-2.png" alt="Fig. 5.2" />
  <figcaption><strong>Fig. 5.2</strong> Constrained associations communicate more knowledge and are more practical designs.<br><strong>Hình 5.2</strong> <em>Các association bị ràng buộc truyền đạt nhiều tri thức hơn và là những thiết kế thực tế hơn.</em></figcaption>
</figure>

<Parallel>
<template #en>

Very often, deeper understanding leads to a "qualified" relationship. Looking deeper into presidents, we realize that (except in a civil war, perhaps) a country has only one president at a time. This qualifier reduces the multiplicity to one-to-one, and explicitly embeds an important rule into the model. Who was president of the United States in 1790? George Washington.

</template>
<template #vi>

Rất thường, sự hiểu biết sâu hơn dẫn đến một quan hệ "được định tính". Nhìn sâu hơn vào các tổng thống, chúng ta nhận ra rằng (trừ trong nội chiến chẳng hạn) một quốc gia chỉ có một tổng thống tại một thời điểm. Qualifier này giảm số lượng quan hệ xuống còn một-một, và nhúng rõ ràng một quy tắc quan trọng vào model. Ai là tổng thống của Hoa Kỳ vào năm 1790? George Washington.

</template>
</Parallel>

<figure id="fig-5-1" data-figs="5.1">
  <img src="/figs/ch05/fig-5-1.png" alt="Fig. 5.1" />
  <figcaption><strong>Fig. 5.1</strong> Some traversal directions reflect a natural bias in the domain.<br><strong>Hình 5.1</strong> <em>Một số chiều duyệt phản ánh xu hướng tự nhiên trong domain.</em></figcaption>
</figure>

<Parallel>
<template #en>

Constraining the traversal direction of a many-to-many association effectively reduces its implementation to one-to-many-a much easier design.

</template>
<template #vi>

Ràng buộc chiều duyệt của một association nhiều-nhiều thực tế làm giảm cài đặt của nó xuống còn một-nhiều — một thiết kế dễ hơn nhiều.

</template>
</Parallel>

<Parallel>
<template #en>

Consistently constraining associations in ways that reflect the bias of the domain not only makes those associations more communicative and simpler to implement, it also gives significance to the remaining bidirectional associations. When the bidirectionality of a relationship is a semantic characteristic of the domain, when it's needed for application functionality, the retention of both traversal directions conveys that.

</template>
<template #vi>

Việc ràng buộc nhất quán các association theo những cách phản ánh xu hướng của domain không chỉ làm cho các association đó truyền đạt được nhiều hơn và đơn giản hơn để cài đặt, mà còn tạo thêm ý nghĩa cho các association hai chiều còn lại. Khi tính hai chiều của một quan hệ là đặc điểm ngữ nghĩa của domain, khi nó cần thiết cho chức năng ứng dụng, việc giữ lại cả hai chiều duyệt thể hiện điều đó.

</template>
</Parallel>

<Parallel>
<template #en>

Of course, the ultimate simplification is to eliminate an association altogether, if it is not essential to the job at hand or the fundamental meaning of the model objects.

</template>
<template #vi>

Tất nhiên, sự đơn giản hóa tối thượng là loại bỏ hoàn toàn một association, nếu nó không thiết yếu cho công việc hiện tại hoặc ý nghĩa cơ bản của các đối tượng model.

</template>
</Parallel>

<BiHeading anchor="associations-s1" en="Example" vi="Ví dụ" />

<BiHeading anchor="associations-s2" en="Associations in a Brokerage Account" vi="Quan hệ kết hợp trong tài khoản môi giới" />

<figure id="fig-5-3" data-figs="5.3">
  <img src="/figs/ch05/fig-5-3.png" alt="Fig. 5.3" />
  <figcaption><strong>Fig. 5.3</strong> <br><strong>Hình 5.3</strong> <em>Sơ đồ tài khoản môi giới</em></figcaption>
</figure>

<Parallel>
<template #en>

One Java implementation of Brokerage Account in this model would be

</template>
<template #vi>

Một cài đặt Java của Brokerage Account trong model này sẽ là

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public class BrokerageAccount {
    String accountNumber;
    Customer customer;
    Set investments;
    // Constructors, etc. omitted public Customer getCustomer() { return customer; } public Set getInvestments() { return investments; } }
```

<Parallel>
<template #en>

But if we need to fetch the data from a relational database, another implementation, equally consistent with the model, would be the following:

</template>
<template #vi>

Nhưng nếu chúng ta cần lấy dữ liệu từ cơ sở dữ liệu quan hệ, một cài đặt khác, nhất quán như nhau với model, sẽ là:

</template>
</Parallel>

<Parallel>
<template #en>

**Table: BROKERAGE\_ACCOUNT**

</template>
<template #vi>

**Bảng: BROKERAGE\_ACCOUNT**

</template>
</Parallel>

<Parallel>
<template #en>

| ACCOUNT_NUMBER   | CUSTOMER_SS_NUMBER   |
|------------------|----------------------|

</template>
<template #vi>

| ACCOUNT_NUMBER   | CUSTOMER_SS_NUMBER   |
|------------------|----------------------|

</template>
</Parallel>

<Parallel>
<template #en>

**Table: CUSTOMER**

</template>
<template #vi>

**Bảng: CUSTOMER**

</template>
</Parallel>

<Parallel>
<template #en>

| SS_NUMBER   | NAME   |
|-------------|--------|

</template>
<template #vi>

| SS_NUMBER   | NAME   |
|-------------|--------|

</template>
</Parallel>

<Parallel>
<template #en>

**Table: INVESTMENT**

</template>
<template #vi>

**Bảng: INVESTMENT**

</template>
</Parallel>

<Parallel>
<template #en>

| ACCOUNT_NUMBER   | STOCK_SYMBOL   | AMOUNT   |
|------------------|----------------|----------|

</template>
<template #vi>

| ACCOUNT_NUMBER   | STOCK_SYMBOL   | AMOUNT   |
|------------------|----------------|----------|

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public class BrokerageAccount {
    String accountNumber;
    String customerSocialSecurityNumber;
    // Omit constructors, etc.
    public Customer getCustomer() {
        String sqlQuery = "SELECT * FROM CUSTOMER WHERE" + "SS_NUMBER='"+customerSocialSecurityNumber+"'";
        return QueryService.findSingleCustomerFor(sqlQuery);
    }

public Set getInvestments() {
    String sqlQuery = "SELECT * FROM INVESTMENT WHERE" + "BROKERAGE_ACCOUNT='"+accountNumber+"'";
    return QueryService.findInvestmentsFor(sqlQuery);
}
}
```

<Parallel>
<template #en>

(Note: The QueryService, a utility for fetching rows from the database and creating objects, is simple for explaining examples, but it's not necessarily a good design for a real project.)

</template>
<template #vi>

(Lưu ý: QueryService, một tiện ích để lấy các hàng từ cơ sở dữ liệu và tạo đối tượng, được đơn giản hóa cho mục đích giải thích ví dụ, nhưng không nhất thiết là một thiết kế tốt cho dự án thực tế.)

</template>
</Parallel>

<Parallel>
<template #en>

Let's refine the model by qualifying the association between Brokerage Account and Investment, reducing its multiplicity. This says there can be only one investment per stock.

</template>
<template #vi>

Hãy tinh chỉnh model bằng cách định tính association giữa Brokerage Account và Investment, giảm số lượng của nó. Điều này có nghĩa là chỉ có thể có một investment cho mỗi cổ phiếu.

</template>
</Parallel>

<figure id="fig-5-4" data-figs="5.4">
  <img src="/figs/ch05/fig-5-4.png" alt="Fig. 5.4" />
  <figcaption><strong>Fig. 5.4</strong> <br><strong>Hình 5.4</strong> <em>Sơ đồ sau khi tinh chỉnh association</em></figcaption>
</figure>

<Parallel>
<template #en>

This wouldn't be true of all business situations (for example, if the lots need to be tracked), but whatever the particular rules, as constraints on associations are discovered they should be included in the model and implementation. They make the model more precise and the implementation easier to maintain.

</template>
<template #vi>

Điều này không đúng với tất cả các tình huống nghiệp vụ (ví dụ, nếu cần theo dõi các lô), nhưng dù quy tắc cụ thể là gì, khi các ràng buộc về association được phát hiện thì chúng nên được đưa vào model và cài đặt. Chúng làm cho model chính xác hơn và cài đặt dễ bảo trì hơn.

</template>
</Parallel>

<Parallel>
<template #en>

The Java implementation could become:

</template>
<template #vi>

Cài đặt Java có thể trở thành:

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public class BrokerageAccount {
    String accountNumber;
    Customer customer;
    Map investments;
    // Omitting constructors, etc.
    public Customer getCustomer() {
        return customer;
    }

public Investment getInvestment(String stockSymbol) {
    return (Investment)investments.get(stockSymbol);
}
}

And an SQL-based implementation would be: public class BrokerageAccount {
    String accountNumber;
    String customerSocialSecurityNumber;
    //Omitting constructors, etc.
```

<CodeCaption en="Code" vi="Mã lệnh" />

```
public Customer getCustomer() {
    String sqlQuery = "SELECT * FROM CUSTOMER WHERE SS_NUMBER='" + customerSocialSecurityNumber + "'";
    return QueryService.findSingleCustomerFor(sqlQuery);
}

public Investment getInvestment(String stockSymbol) {
    String sqlQuery = "SELECT * FROM INVESTMENT " + "WHERE BROKERAGE_ACCOUNT='" + accountNumber + "'" + "AND STOCK_SYMBOL='" + stockSymbol +"'";
    return QueryService.findInvestmentFor(sqlQuery);
}
}
```

<Parallel>
<template #en>

Carefully distilling and constraining the model's associations will take you a long way toward a MODEL-DRIVEN DESIGN. Now let's turn to the objects themselves. Certain distinctions clarify the model while making for a more practical implementation . . . .

</template>
<template #vi>

Việc chắt lọc và ràng buộc cẩn thận các association của model sẽ đưa bạn đi một chặng đường dài hướng đến thiết kế hướng mô hình. Bây giờ hãy chuyển sang bản thân các đối tượng. Một số phân biệt nhất định làm rõ model đồng thời tạo ra một cài đặt thực tế hơn. . . .

</template>
</Parallel>
