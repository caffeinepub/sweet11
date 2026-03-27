import Time "mo:core/Time";
import Order "mo:core/Order";
import Int "mo:core/Int";
import Array "mo:core/Array";
import List "mo:core/List";

actor {
  type Enquiry = {
    name : Text;
    phone : Text;
    orderRequirement : Text;
    submittedAt : Time.Time;
  };

  module Enquiry {
    public func compare(e1 : Enquiry, e2 : Enquiry) : Order.Order {
      Int.compare(e2.submittedAt, e1.submittedAt);
    };
  };

  let enquiries = List.empty<Enquiry>();

  public shared ({ caller }) func submitEnquiry(name : Text, phone : Text, orderRequirement : Text) : async () {
    let newEnquiry : Enquiry = {
      name;
      phone;
      orderRequirement;
      submittedAt = Time.now();
    };
    enquiries.add(newEnquiry);
  };

  public query ({ caller }) func getAllEnquiries() : async [Enquiry] {
    enquiries.toArray().sort();
  };
};
